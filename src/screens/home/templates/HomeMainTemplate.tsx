import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import ArticleComponent2 from '../buttons/HomeArticleButton';
import RecommendedPostandArticles from '../components/RecommendedPostandArticles';
import Tips from '../components/Tips';
import HomeActivitiesButton from '../buttons/HomeActivitiesButtom';
import CurrentChildSelected from '../components/CurrentChildSelected';
import ChildSelectorHome from '../components/ChildSelectorHome';

const HomeMainTemplate = () => {
  const [visible, setVisible] = useState(false);

  return (
    <View>
      <ScrollView style={{ paddingBottom: 10 }}>
        <CurrentChildSelected onButtonPress={() => setVisible(true)} />

        <Tips />

        <RecommendedPostandArticles />

        <View style={{ flexDirection: 'row', alignSelf: 'center' }}>
          <ArticleComponent2 />
          {/* <ChatComponent /> */}
        </View>

        <HomeActivitiesButton />

        <View style={{ height: 50 }} />
      </ScrollView>

      {visible && <ChildSelectorHome onClose={() => setVisible(false)} />}
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    justifyContent: 'center',
    flexDirection: 'row',
  },
});

export default HomeMainTemplate;
