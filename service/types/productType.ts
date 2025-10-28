// export interface ProductProp {
//   id: number;
//   category_id: number;
//   name: string;
//   description: string;
//   price: number;
//   image: string;
//   is_active: boolean;
// }

export interface ProductProp {
  id: number;
  category_id: number;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: {
    id: number;
    name: string;
  };
  is_active: boolean;
}
