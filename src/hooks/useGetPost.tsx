import { useEffect, useState } from 'react';
import { getInfoPostByIdLang, getPostForUserIdAndInstance } from '../services/posts.service';
import i18n from '../helpers/i18n';

const useGetPost = () => {
  const [postId, setPostId] = useState('');
  const [postSlug, setPostSlug] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const resp = await getPostForUserIdAndInstance('userId', 'id', true);
        const { set_attributes } = resp.data;
        const response = await getInfoPostByIdLang(set_attributes.post_id, i18n.currentLocale());
        setPostSlug(response.data.data.slug);
        setPostId(set_attributes.post_id);
        setLoading(false);
      } catch (e) {
        console.error('Error useGetPost >>', e);
        setLoading(false);
      }
    })();
  }, []);

  return { postId, postSlug, loading };
};

export default useGetPost;
