import { useEffect, useState } from 'react';
import { AFINICONTENT_URI } from '../../environment';

const useGetPostWordpress = (slug: string) => {
  const [content, setContent] = useState('');
  const [wpPostStatus, setWpPostStatus] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [isFetch, setIsFetch] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setIsFetch(true);
        const resp = await fetch(`${AFINICONTENT_URI}/posts?slug=${slug}`);
        const data = await resp.json();
        setWpPostStatus(data[0].status || null);
        setTitle(data[0].title.rendered);
        setContent(data[0].content.rendered);
        const respImg = await fetch(`${AFINICONTENT_URI}/media/${data[0].featured_media}`);
        const dataImg = await respImg.json();
        setImage(dataImg);
      } catch (err) {
        console.error(err);
      } finally {
        setIsFetch(false);
      }
    })();
  }, [slug]);

  return { content, image, title, isFetch, wpPostStatus };
};

export default useGetPostWordpress;
