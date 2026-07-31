import { render } from '@testing-library/react-native';
import { Text } from 'react-native';

test('render works', async () => {
  const utils = await render(<Text>Hello</Text>);
  console.log(utils);

  expect(utils.getByText('Hello')).toBeTruthy();
});