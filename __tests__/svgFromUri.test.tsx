import renderer, { act } from 'react-test-renderer';
import { SvgFromUri } from '../src/xml';
import { fetchText } from '../src/utils/fetchData';

jest.mock('../src/utils/fetchData', () => ({
  fetchText: jest.fn(),
}));

const mockedFetchText = fetchText as jest.MockedFunction<typeof fetchText>;

describe('SvgFromUri callbacks', () => {
  beforeEach(() => {
    mockedFetchText.mockReset();
  });

  test('calls onLoad once the svg is fetched', async () => {
    mockedFetchText.mockResolvedValueOnce('<svg width="1" height="1" />');
    const onLoad = jest.fn();
    const onError = jest.fn();

    await act(async () => {
      renderer.create(
        <SvgFromUri uri="image.svg" onLoad={onLoad} onError={onError} />
      );
    });

    expect(onLoad).toHaveBeenCalledTimes(1);
    expect(onError).not.toHaveBeenCalled();
  });

  test('calls onError when fetching fails', async () => {
    const consoleError = jest
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    const error = new Error('failed');
    mockedFetchText.mockRejectedValueOnce(error);
    const onLoad = jest.fn();
    const onError = jest.fn();

    await act(async () => {
      renderer.create(
        <SvgFromUri uri="image.svg" onLoad={onLoad} onError={onError} />
      );
    });

    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledWith(error);
    expect(onLoad).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalledWith(error);
    consoleError.mockRestore();
  });

  test('does not call onLoad without a uri', async () => {
    const onLoad = jest.fn();

    await act(async () => {
      renderer.create(<SvgFromUri uri={null} onLoad={onLoad} />);
    });

    expect(mockedFetchText).not.toHaveBeenCalled();
    expect(onLoad).not.toHaveBeenCalled();
  });
});
