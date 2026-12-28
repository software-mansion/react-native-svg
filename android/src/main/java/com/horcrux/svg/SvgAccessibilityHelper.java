/*
 * Copyright (c) 2015-present, Horcrux.
 * All rights reserved.
 *
 * This source code is licensed under the MIT-style license found in the
 * LICENSE file in the root directory of this source tree.
 */

package com.horcrux.svg;

import android.graphics.Rect;
import android.graphics.RectF;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.core.view.accessibility.AccessibilityNodeInfoCompat;
import androidx.core.view.accessibility.AccessibilityNodeProviderCompat;
import androidx.customview.widget.ExploreByTouchHelper;
import java.util.ArrayList;
import java.util.List;

/**
 * Exposes the accessible elements of an {@link SvgView} to screen readers as virtual views.
 *
 * <p>SVG elements are drawn into one bitmap, and their groups have no size, so Android cannot find
 * them by touch or focus them one by one. This helper reports each element with {@code accessible}
 * (passed to Android as {@code screenReaderFocusable}) as a virtual view with the bounds it was
 * drawn at.
 */
class SvgAccessibilityHelper extends ExploreByTouchHelper {
  private final SvgView mSvgView;
  private final List<VirtualView> mNodes = new ArrayList<>();
  private final List<RectF> mBounds = new ArrayList<>();

  SvgAccessibilityHelper(SvgView svgView) {
    super(svgView);
    mSvgView = svgView;
  }

  /** Whether the view has any element that a screen reader should focus. */
  static boolean hasAccessibleNodes(ViewGroup parent) {
    List<VirtualView> nodes = new ArrayList<>();
    collectAccessibleNodes(parent, nodes);
    return !nodes.isEmpty();
  }

  /**
   * Reads the accessible elements and their bounds again. Returns whether anything changed, so the
   * caller only tells the screen reader about real changes.
   */
  boolean updateNodes() {
    List<VirtualView> nodes = new ArrayList<>();
    collectAccessibleNodes(mSvgView, nodes);
    List<RectF> bounds = new ArrayList<>();
    for (VirtualView node : nodes) {
      bounds.add(new RectF(node.getClientRect()));
    }
    if (nodes.equals(mNodes) && bounds.equals(mBounds)) {
      return false;
    }
    mNodes.clear();
    mNodes.addAll(nodes);
    mBounds.clear();
    mBounds.addAll(bounds);
    return true;
  }

  // An accessible element is one item for the screen reader, like an accessible View, so the
  // elements inside it are not collected.
  private static void collectAccessibleNodes(ViewGroup parent, List<VirtualView> nodes) {
    for (int i = 0; i < parent.getChildCount(); i++) {
      View child = parent.getChildAt(i);
      if (!(child instanceof VirtualView) || child instanceof DefinitionView) {
        continue;
      }
      VirtualView node = (VirtualView) child;
      if ("none".equals(node.mDisplay)) {
        continue;
      }
      if (isAccessible(node)) {
        if (node.getClientRect() != null) {
          nodes.add(node);
        }
      } else {
        collectAccessibleNodes(node, nodes);
      }
    }
  }

  private static boolean isAccessible(View view) {
    return Build.VERSION.SDK_INT >= Build.VERSION_CODES.P && view.isScreenReaderFocusable();
  }

  @Override
  public @Nullable AccessibilityNodeProviderCompat getAccessibilityNodeProvider(
      @NonNull View host) {
    // Without accessible elements, the SVG stays one item, as it was before.
    return mNodes.isEmpty() ? null : super.getAccessibilityNodeProvider(host);
  }

  @Override
  protected int getVirtualViewAt(float x, float y) {
    // The last element drawn is on top.
    for (int i = mBounds.size() - 1; i >= 0; i--) {
      if (mBounds.get(i).contains(x, y)) {
        return i;
      }
    }
    return INVALID_ID;
  }

  @Override
  protected void getVisibleVirtualViews(List<Integer> virtualViewIds) {
    for (int i = 0; i < mNodes.size(); i++) {
      virtualViewIds.add(i);
    }
  }

  @Override
  protected void onPopulateNodeForVirtualView(
      int virtualViewId, @NonNull AccessibilityNodeInfoCompat node) {
    if (virtualViewId < 0 || virtualViewId >= mNodes.size()) {
      // The elements changed after the screen reader asked; it asks again after invalidateRoot().
      node.setContentDescription("");
      node.setBoundsInParent(new Rect(0, 0, 1, 1));
      return;
    }
    VirtualView view = mNodes.get(virtualViewId);
    RectF rect = mBounds.get(virtualViewId);
    Rect bounds =
        new Rect(
            (int) Math.floor(rect.left),
            (int) Math.floor(rect.top),
            (int) Math.ceil(rect.right),
            (int) Math.ceil(rect.bottom));
    if (!bounds.intersect(0, 0, mSvgView.getWidth(), mSvgView.getHeight())) {
      bounds.set(0, 0, 1, 1);
    }
    node.setBoundsInParent(bounds);
    node.setClassName(View.class.getName());
    node.setContentDescription(view.getContentDescription());
    if (view.isResponsible()) {
      node.setClickable(true);
      node.addAction(AccessibilityNodeInfoCompat.ACTION_CLICK);
    }
  }

  @Override
  protected boolean onPerformActionForVirtualView(
      int virtualViewId, int action, @Nullable Bundle arguments) {
    return false;
  }
}
