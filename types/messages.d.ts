// Type definitions for messages domain
// Path: /Users/kiba/edu/xxii/domains/messages/

/// <reference types="./globalstorage" />
/// <reference types="./entities" />

import GS = require('globalstorage');

/**
 * Input parameters for creating a new post/message
 */
declare interface CreateMessageInput {
  /** Author ID (must exist in storage) */
  author: string;
  /** Post title */
  title: string;
  /** Post content */
  content: string;
  /** Feed ID (must exist in storage) */
  feed: string;
}

/**
 * Result of creating a new post/message
 */
declare interface CreateMessageResult {
  /** ID of the created post */
  postId: string;
}

/**
 * Input parameters for publishing a post
 */
declare interface PublishMessageInput {
  /** ID of the post to publish */
  postId: string;
}

/**
 * Messages domain interface
 */
declare interface MessagesDomain {
  /**
   * Create a new post in draft status
   * @param input - Creation parameters
   * @returns Promise resolving to creation result
   * @throws Error if author or feed not found
   */
  create(input: CreateMessageInput): Promise<CreateMessageResult>;

  /**
   * Publish a draft post
   * @param input - Publish parameters
   * @returns Promise resolving when post is published
   * @throws Error if post not found
   */
  publish(input: PublishMessageInput): Promise<void>;
}

/**
 * Factory function that creates the messages domain
 * @param storage - GlobalStorage instance
 * @returns Messages domain interface
 */
declare function createMessagesDomain(storage: GS.Storage): MessagesDomain;

export = createMessagesDomain;
