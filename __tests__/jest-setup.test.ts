describe('ThriveMind Jest setup', () => {
  it('runs a basic test successfully', () => {
    expect(1 + 1).toBe(2);
  });

  it('can verify string values', () => {
    const appName = 'ThriveMind';

    expect(appName).toBe('ThriveMind');
  });
});