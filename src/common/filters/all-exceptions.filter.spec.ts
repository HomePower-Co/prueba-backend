import { ArgumentsHost, HttpException, HttpStatus } from '@nestjs/common';
import { AllExceptionsFilter } from './all-exceptions.filter';

function createHostMock() {
  const json = jest.fn();
  const status = jest.fn(() => ({ json }));
  const getResponse = jest.fn(() => ({ status }));
  const getRequest = jest.fn(() => ({ url: '/test' }));
  const switchToHttp = jest.fn(() => ({ getResponse, getRequest }));
  const host = { switchToHttp } as unknown as ArgumentsHost;
  return { host, status, json };
}

describe('AllExceptionsFilter', () => {
  it('should format HttpException response', () => {
    const filter = new AllExceptionsFilter();
    const { host, status, json } = createHostMock();
    const exception = new HttpException({ message: ['a', 'b'], error: 'Bad Request' }, HttpStatus.BAD_REQUEST);

    filter.catch(exception, host);

    expect(status).toHaveBeenCalledWith(400);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 400,
        message: ['a', 'b'],
        error: 'Bad Request',
        errors: ['a', 'b'],
        path: '/test',
      }),
    );
  });

  it('should handle generic Error as 500', () => {
    const filter = new AllExceptionsFilter();
    const { host, status, json } = createHostMock();
    const exception = new Error('boom');

    filter.catch(exception, host);

    expect(status).toHaveBeenCalledWith(500);
    expect(json).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCode: 500,
        message: 'boom',
        path: '/test',
      }),
    );
  });
});
