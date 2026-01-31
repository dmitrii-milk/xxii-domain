const globalStorage = require('../global-storage/gs');
const initMessageDomain = require('./domains/messages');

const main = async () => {
  // App start and init
  const storage = await globalStorage.open();
  const messageDomain = initMessageDomain(storage);

  // Create post
  const title = 'Example';
  const content = 'Text';
  const post = { author: '123', title, content, feed: '123' };
  const postId = await messageDomain.create(post);
  console.log('Post created:', postId);

  // Publish post
  await messageDomain.publish({ postId });
  console.log('Post published');
};

main();
