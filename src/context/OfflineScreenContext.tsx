import { ActitiviesOfflineContext, ActivityOfflinePayloadI } from './ActitiviesOfflineContext';
import { AFINICONTENT_URI } from '../../environment';
import { getImageAsBase64 } from '../services/device.service';
import { getDefaultActivities } from '../services/offline-content';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export const OfflineScreenContext = createContext({} as any);

const OfflineScreenProvider = ({ children }: any) => {
  const { addActivity } = useContext(ActitiviesOfflineContext);
  const [loading, setLoading] = useState(false);

  const getDefaultPostOfflineData = useCallback(async () => {
    try {
      setLoading(true);
      const resp = await getDefaultActivities();
      const { activities = [], articles } = resp.data;
      let ids = [];
      let idsActivities = [];
      let idsArticles = [];
      if (activities.length > 0) {
        activities.forEach((item: any) => {
          getInfoPost(item, 'post');
        });
        idsActivities = activities.map((item: any) => String(item.id));
      }
      if (articles.length > 0) {
        articles.forEach((item: any) => {
          getInfoPost(item, 'article');
        });
        idsArticles = articles.map((item: any) => String(item.id));
      }
      ids = idsActivities.concat(idsArticles);
      console.info({ message: 'Busqueda de default post finalizado con exito' });
    } catch (e: any) {
      console.error({
        message: 'getDefaultPostOfflineData - offline screen context',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getDefaultPostOfflineData();
  }, [getDefaultPostOfflineData]);

  const getInfoPost = async (post: any, typePost: string) => {
    try {
      const { link_post, id } = post;
      const slug = link_post.split('/')[3];

      if (slug.length > 0) {
        // get post content from wordpress
        let uriWordpress =
          typePost === 'article'
            ? `${AFINICONTENT_URI}/article?slug=${slug}`
            : `${AFINICONTENT_URI}/posts?slug=${slug}`;

        const resp = await fetch(uriWordpress);
        const data = await resp.json();

        // get image from wordpress
        const respImg = await fetch(`${AFINICONTENT_URI}/media/${data[0].featured_media}`);
        const dataImg = await respImg.json();

        // encode image  as base64
        const res = await getImageAsBase64(dataImg.guid.rendered);
        const image = res.data.image || '';

        const payload: ActivityOfflinePayloadI = {
          title: data[0].title.rendered,
          image,
          body: data[0].content.rendered,
          post_id: id,
          type: 'generic',
        };
        addActivity(payload);
      }
    } catch (e: any) {
      console.error({ error: e, message: 'getInfoPost - offline screen context' });
    }
  };

  return (
    <OfflineScreenContext.Provider
      value={{
        getDefaultPostOfflineData,
        loading,
      }}>
      {children}
    </OfflineScreenContext.Provider>
  );
};

export default OfflineScreenProvider;

export const useOfflineScreenContext = () => {
  const context = useContext(OfflineScreenContext);

  if (!context) {
    return new Error('Context not defined');
  }

  return context;
};
