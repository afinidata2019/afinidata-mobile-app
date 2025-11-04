import { Tip } from '../interfaces/activities.interface';

export interface IContent {
  id: number;
  slug: string;
  image: string;
  title: string;
  type: string;
}

export const getRecommendedContent = async (item: Tip) => {
  let recommended_content: IContent[] = [];
  try {
    if (item.activities?.length >= 2) {
      recommended_content.push({
        id: item.activities[0].post.id,
        slug: item.activities[0].slug,
        image: item.activities[0].post.thumbnail,
        title: item.activities[0].title,
        type: 'Activity',
      });
      recommended_content.push({
        id: item.activities[1].post.id,
        slug: item.activities[1].slug,
        image: item.activities[1].post.thumbnail,
        title: item.activities[1].title,
        type: 'Activity',
      });
      return recommended_content;
    } else if (item.articles?.length >= 2) {
      recommended_content.push({
        id: item.articles[0].article.id,
        slug: item.articles[0].slug,
        image: item.articles[0].article.thumbnail,
        title: item.articles[0].name,
        type: 'Article',
      });
      recommended_content.push({
        id: item.articles[1].article.id,
        slug: item.articles[1].slug,
        image: item.articles[1].article.thumbnail,
        title: item.articles[1].name,
        type: 'Article',
      });
      return recommended_content;
    } else if (item.articles?.length >= 1 && item.activities?.length >= 1) {
      recommended_content.push({
        id: item.activities[0].post.id,
        slug: item.activities[0].slug,
        image: item.activities[0].post.thumbnail,
        title: item.activities[0].title,
        type: 'Activity',
      });
      recommended_content.push({
        id: item.articles[0].article.id,
        slug: item.articles[0].slug,
        image: item.articles[0].article.thumbnail,
        title: item.articles[0].name,
        type: 'Article',
      });
      return recommended_content;
    } else if (item.articles?.length === 1) {
      recommended_content.push({
        id: item.articles[0].article.id,
        slug: item.articles[0].slug,
        image: item.articles[0].article.thumbnail,
        title: item.articles[0].name,
        type: 'Article',
      });
      return recommended_content;
    } else if (item.activities?.length === 1) {
      recommended_content.push({
        id: item.activities[0].post.id,
        slug: item.activities[0].slug,
        image: item.activities[0].post.thumbnail,
        title: item.activities[0].title,
        type: 'Activity',
      });
      return recommended_content;
    }
  } catch (r) {
    console.error('error in recommendedContent ' + r);
  }
  return recommended_content;
};
