'use strict';

const MESSAGE_STATUSES = require('./constants/statuses');

/**
 * @typedef {import('../../types/messages').CreateMessageInput} CreateMessageInput
 * @typedef {import('../../types/messages').CreateMessageResult} CreateMessageResult
 * @typedef {import('../../types/messages').PublishMessageInput} PublishMessageInput
 * @typedef {import('../../types/messages').MessagesDomain} MessagesDomain
 * @typedef {import('globalstorage').Storage} Storage
 * @typedef {import('../../types/entities').PostRecord} PostRecord
 */

/**
 * Create a new post in draft status
 * @param {Storage} storage - GlobalStorage instance
 * @returns {(input: CreateMessageInput) => Promise<CreateMessageResult>}
 */
const create =
  (storage) =>
  async ({ author, title, content, feed }) => {
    const [authorExists, feedExists] = await Promise.all([
      storage.has(author),
      storage.has(feed),
    ]);

    if (!authorExists) throw new Error('Author not found');

    if (!feedExists) throw new Error('Feed not found');

    const postPayload = {
      author,
      content,
      created: new Date().getTime(),
      title,
      status: MESSAGE_STATUSES.DRAFT,
    };

    const postId = await storage.insert(postPayload);

    return { postId };
  };

/**
 * Publish a draft post
 * @param {Storage} storage - GlobalStorage instance
 * @returns {(input: PublishMessageInput) => Promise<void>}
 */
const publish =
  (storage) =>
  async ({ postId }) => {
    /** @type {PostRecord | null} */
    const postRecord = await storage.get(postId);

    if (!postRecord) throw new Error('Post not found');

    postRecord.status = MESSAGE_STATUSES.PUBLISHED;

    await postRecord.save();
  };

/**
 * Initialize messages domain
 * @param {Storage} storage - GlobalStorage instance
 * @returns {MessagesDomain}
 */
module.exports = (storage) => ({
  create: create(storage),
  publish: publish(storage),
});
