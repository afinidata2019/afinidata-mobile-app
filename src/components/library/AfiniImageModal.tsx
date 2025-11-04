import React, { ReactNode } from 'react';
import { View, StyleSheet, Modal, Dimensions, Image } from 'react-native';
import AfiniButton from './AfiniButton';
import i18n from '../../helpers/i18n';
import AfiniText from './AfiniText';

/*If you need another image just add it here*/
const images = [{ id: '1', uri: require('../../../assets/baby/baby.png') }];

type PropsT = {
  isVisible: boolean;
  onClose: () => void;
  type?: 'success' | 'error' | 'none';
  text?: string;
  title?: string;
  content?: string[];
  btnText?: string;
  btnTitle?: string;
  onAction?: () => void;
  children?: ReactNode;
  imageId?: number;
};
const { width: w } = Dimensions.get('window');

const AfiniImageModal = ({
  isVisible,
  onClose,
  type = 'success',
  text = '',
  content = [],
  title = '',
  onAction,
  btnText = '',
  btnTitle = '',
  children,
  imageId = 1,
}: PropsT) => {
  const imageSource = images.find((image) => image.id === String(imageId))?.uri;

  return (
    <Modal visible={isVisible} transparent={true} animationType="fade" onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={{ marginBottom: 20 }}>
            {imageSource && (
              <Image
                source={imageSource}
                style={{
                  width: '30%',
                  height: undefined,
                  resizeMode: 'contain',
                  aspectRatio: 1,
                }}
              />
            )}
          </View>

          {title !== '' && <AfiniText style={styles.title}>{title}</AfiniText>}

          {text !== '' && <AfiniText style={styles.modalText}>{text}</AfiniText>}

          {content.length > 0 && (
            <View style={{ marginVertical: 10 }}>
              {content.map((item: any, index: number) => (
                <AfiniText style={styles.list} key={index + Date.now()}>
                  {item}
                </AfiniText>
              ))}
            </View>
          )}

          {onAction && (
            <View style={{ marginBottom: 20 }}>
              <AfiniButton buttonWidth={0.6} onPress={onAction} title={btnTitle} />
            </View>
          )}

          {children && children}

          <AfiniButton
            buttonWidth={0.6}
            onPress={onClose}
            title={btnText ? btnText : i18n.t('cerrar')}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 22,
    backgroundColor: 'rgba(0,0,0,.7)',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: w * 0.8,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    marginBottom: 25,
    textAlign: 'center',
  },
  list: {
    marginVertical: 5,
    marginHorizontal: 5,
  },
});

export default AfiniImageModal;
