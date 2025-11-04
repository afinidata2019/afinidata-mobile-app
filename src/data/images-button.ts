interface ImageI {
  [key: string]: {
    id: number;
    uri: any;
  };
}

export const IMAGES_BUTTON: ImageI = {
  facebook: {
    id: 2,
    uri: require('../../assets/login-stack/facebook.png'),
  },
  mail: {
    id: 1,
    uri: require('../../assets/login-stack/mail.png'),
  },
  google: { id: 3, uri: require('../../assets/login-stack/google.png') },
  ios: { id: 4, uri: require('../../assets/login-stack/mac.png') },
  phone: { id: 5, uri: require('../../assets/login-stack/phone.png') },
  code: { id: 5, uri: require('../../assets/login-stack/code.png') },
};
