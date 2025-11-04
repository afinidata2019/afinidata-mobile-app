import { useNavigation } from '@react-navigation/native';
import React, { useContext, useState } from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';
import useGetPostWordpress from '../../hooks/useGetPostWordpress';
import { Button } from 'react-native-paper';
import { colorsPallete } from '../../theme/colors';
import i18n from '../../helpers/i18n';
import { ActitiviesOfflineContext } from '../../context/ActitiviesOfflineContext';
import AfiniModal from '../library/AfiniModal';
import { getImageAsBase64 } from '../../services/device.service';
import Spinner from '../library/Spinner';

const SavedActivitiesModals = ({ item, content }: any) => {
  const { addActivity, activities, getActivityByAfinidataPostId, totalRows } =
    useContext(ActitiviesOfflineContext);
  const { slug } = item;
  const navigation = useNavigation();
  const [modal1, setModal1] = useState(false);
  const [modal2, setModal2] = useState(false);
  const [modal3, setModal3] = useState(false);
  const [modal4, setModal4] = useState(false);
  const [loader, setLoader] = useState(false);

  const handleDownload = async () => {
    try {
      if (activities.length >= 15) {
        setModal3(true);
        return;
      }

      setLoader(true);
      if (item.post.id) {
        // encode image  as base64
        const res = await getImageAsBase64(item.post.thumbnail);
        const image = res.data.image || '';
        // add activity to sqllite
        await addActivity({
          post_id: item.post.id,
          title: item.title,
          body: content,
          image,
          typeEntry: 'user',
        });

        setLoader(false);
        setModal1(true);
        await getActivityByAfinidataPostId(item.post.id);
      }
    } catch (e: any) {
      console.error(e.response);
      setLoader(false);
      setModal2(true);
    }
  };

  return (
    <View style={styles.root}>
      <Spinner visible={loader} />
      <AfiniModal
        onClose={() => setModal1(false)}
        isVisible={modal1}
        onAction={() => {
          setModal1(false);
          navigation.navigate(i18n.t('my_bottom_tabs_guardadas'), {
            screen: 'SavedActivitiesListScreen',
          });
        }}
        text={i18n.t('activity_screen_actividad_descargada_exitosamente')}
        type="success"
      />
      <AfiniModal
        onClose={() => {
          setModal2(false);
          setTimeout(() => {
            setModal4(true);
          }, 200);
        }}
        isVisible={modal2}
        text={i18n.t('activity_screen_error_descargar_actividad')}
        btnText={i18n.t('activity_screen_intentar_de_nuevo')}
        type="error"
      />
      <AfiniModal
        onClose={() => setModal3(false)}
        isVisible={modal3}
        onAction={() => {
          setModal3(false);
          navigation.navigate(i18n.t('my_bottom_tabs_guardadas'), {
            screen: 'SavedActivitiesListScreen',
          });
        }}
        text={i18n.t('activity_screen_limite_actividades_descargadas')}
        type="error"
      />
      <AfiniModal
        onClose={() => setModal4(false)}
        isVisible={modal4}
        title={i18n.t('activity_screen_como_descargar_actividades')}
        content={[
          i18n.t('activity_screen_asegurarse_tener_internet'),
          i18n.t('activity_screen_presionar_descargar_actividad'),
          i18n.t('activity_screen_encuentra_actividades_descargadas'),
        ]}
        type="none"
      />
      <View style={{ ...styles.buttonContainer, display: totalRows > 0 ? 'none' : 'flex' }}>
        <Button
          mode="contained"
          icon=""
          color={colorsPallete.afiniPink}
          style={{ borderRadius: 5 }}
          labelStyle={{ color: colorsPallete.white }}
          onPress={handleDownload}>
          {i18n.t('activity_screen_descargar_actividad')}
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  buttonContainer: {
    marginHorizontal: 10,
    marginTop: 10,
  },
});

export default SavedActivitiesModals;
