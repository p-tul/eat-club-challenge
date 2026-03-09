export type RawDeal = {
  objectId?: string;
  discount?: string | number;
  dineIn?: string | boolean;
  lightning?: string | boolean;
  open?: string;
  close?: string;
  start?: string;
  end?: string;
  qtyLeft?: string | number;
};

export type RawRestaurant = {
  objectId?: string;
  name?: string;
  address1?: string;
  suburb?: string;
  cuisines?: string[];
  imageLink?: string;
  open?: string;
  close?: string;
  deals?: RawDeal[];
};

export type EatClubResponse = {
  restaurants?: RawRestaurant[];
};

export type Deal = {
  id: string;
  discount: number;
  dineIn: boolean;
  lightning: boolean;
  start?: string;
  end?: string;
  qtyLeft?: number;
};

export type Restaurant = {
  id: string;
  slug: string;
  name: string;
  address: string;
  suburb: string;
  cuisines: string[];
  imageUrl: string;
  open?: string;
  close?: string;
  deals: Deal[];
  bestDiscount: number;
};