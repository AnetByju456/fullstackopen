import { Platform } from 'react-native';


const theme = {
  colors: {
    textPrimary: '#dae7f5',
    textSecondary: '#8e9296',
    textBlack : "#000000",
    primary: '#0a4282',
    appBar: '#252e34',
  },
  fontSizes: {
    body: 20,
    subheading: 20,
  },
  fonts: {
  main: Platform.select({
    android: 'Roboto',
    ios: 'Arial',
    default: 'System',
  }),
},
  fontWeights: {
    normal: '400',
    bold: '700',
  },
};

export default theme;