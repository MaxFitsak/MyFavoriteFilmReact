export interface LandmarkItem {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
}

export interface CityData {
  name: string;
  country: string;
  foundedYear: number;
  summary: string;
  famousLandmark: LandmarkItem;
  otherLandmarks: LandmarkItem[];
  photos: { id: number; title: string; imageUrl: string }[];
}