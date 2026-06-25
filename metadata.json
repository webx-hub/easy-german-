/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Course {
  id: string;
  level: string; // "A1", "A2", "B1", "B2"
  title: string; // e.g. "Foundation", "Elementary"
  subtitle: string;
  description: string;
  topics: string[];
  duration: string;
  schedule: string;
  regularFee: number;
  currentFee: number;
  offer: string;
}

export interface Review {
  id: string;
  name: string;
  level: string;
  reviewText: string;
  location?: string;
  videoUrl?: string; // Optional YouTube testimonial link
}

export interface VideoItem {
  id: string;
  title: string;
  type: "demo" | "feedback" | "speaking" | "guidance";
  youtubeId: string; // The specific YouTube video ID for embedding
  thumbnailUrl: string;
  duration: string;
}

export interface InquiryFormData {
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  level: string;
  purpose: string;
  message: string;
}

export interface PopupFormData {
  fullName: string;
  mobileNumber: string;
  goal: string;
}
