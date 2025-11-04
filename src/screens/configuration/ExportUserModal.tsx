// App.tsx (Expo/React Native)
import React, { useState } from 'react';
import crypto from 'react-native-quick-crypto';
import { File, Paths } from 'expo-file-system';
import AfiniModal from '../../components/library/AfiniModal';
import { userEncryptionIv, userEncryptionKey } from '../../../environment';
import { Buffer } from 'buffer';
// import * as Sharing from "expo-sharing";

type PropsT = {
  isVisible: boolean;
  onClose: () => void;
  text?: string;
  title?: string;
};

export default function ExportDataModal({ isVisible, title, text, onClose }: PropsT) {
  const [visible, setVisible] = useState(false);

  const exampleData = {
    id: 1,
    name: 'Raul',
    role: 'Developer',
    timestamp: new Date().toISOString(),
  };

  const encrypt = (text: string) => {
    const cipher = crypto.createCipheriv(
      'aes-256-cbc',
      Buffer.from(userEncryptionKey!, 'base64'),
      Buffer.from(userEncryptionIv!, 'base64')
    );
    let encrypted = cipher.update(text, 'utf8', 'base64');
    //ts-ignore
    encrypted += cipher.final('base64');
    return encrypted;
  };

  const decrypt = (encrypted: string) => {
    const decipher = crypto.createDecipheriv(
      'aes-256-cbc',
      Buffer.from(userEncryptionKey!, 'base64'),
      Buffer.from(userEncryptionIv!, 'base64')
    );
    let decrypted = decipher.update(encrypted, 'base64', 'utf8');
    decrypted += decipher.final('utf8');
    return decrypted;
  };

  const handleOk = async () => {
    try {
      const filePath = `${Paths.document.uri}/secret.txt`;
      const file = new File(filePath);
      const json = JSON.stringify(exampleData);
      const encrypted = encrypt(json);
      console.log(filePath);
      file.create();
      file.write(encrypted);
      console.log('✅ File written at:', filePath);
      // if (await Sharing.isAvailableAsync()) {
      //     await Sharing.shareAsync(filePath);
      // } else {
      //     console.log("Sharing not available on this device");
      // }

      onClose();
    } catch (err) {
      console.error('❌ Read failed:', err);
      const filePath = `${Paths.document.uri}/secret.txt`;
      // if (await Sharing.isAvailableAsync()) {
      //     await Sharing.shareAsync(filePath);
      // } else {
      //     console.log("Sharing not available on this device");
      // }
      return null;
    }
  };

  return (
    <AfiniModal
      isVisible={isVisible}
      type="warning"
      title={title}
      closeButton={true}
      btnText={text}
      onAction={() => handleOk()}
      onClose={() => true}
      actionButtonText={'gaurdar'}
    />
  );
}
