import React, { ReactNode } from 'react';
import { View, StyleSheet, Modal, Dimensions } from 'react-native';
import AfiniButton from './AfiniButton';
import { Ionicons } from '@expo/vector-icons';
import { colorsPallete } from '../../theme/colors';
import i18n from '../../helpers/i18n';
import AfiniText from './AfiniText';

type PropsT = {
  isVisible: boolean;
  onClose: () => void;
  type?: 'success' | 'error' | 'none' | 'warning';
  text?: string;
  title?: string;
  content?: string[];
  btnText?: string;
  onAction?: () => void;
  children?: ReactNode;
  closeButton?: boolean;
  actionButtonText?: string;
};
const { width: w } = Dimensions.get('window');

const AfiniModal = ({
  isVisible,
  onClose,
  type = 'success',
  text = '',
  content = [],
  title = '',
  onAction,
  btnText = '',
  children,
  closeButton = true,
  actionButtonText,
}: PropsT) => {
  return (
    <Modal visible={isVisible} transparent={true} animationType="fade" onRequestClose={onClose}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={{ marginBottom: 20 }}>
            {type === 'error' && <Ionicons name="close-circle-sharp" size={60} color="#f21370" />}

            {type === 'success' && (
              <Ionicons name="checkmark-circle-sharp" size={60} color={colorsPallete.afiniGreen} />
            )}

            {type === 'warning' && (
              <Ionicons name="alert-circle-outline" size={60} color={colorsPallete.afiniOrange} />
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
              <AfiniButton
                buttonWidth={0.6}
                onPress={onAction}
                title={actionButtonText ? actionButtonText : i18n.t('saved_activities')}
              />
            </View>
          )}

          {children && children}

          {closeButton && (
            <AfiniButton
              buttonWidth={0.6}
              onPress={onClose}
              title={btnText ? btnText : i18n.t('cerrar')}
            />
          )}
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

export default AfiniModal;
