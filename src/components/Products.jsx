import Product from "./Product";
const products = [
    {
        id: 1,
        name: "Pizza",
        urlImage:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=781&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        price: 0.01,
    },
    {
        id: 2,
        name: "Vegan salad bowl",
        urlImage:
        "https://plus.unsplash.com/premium_photo-1664648005706-98c10e27949f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8VmVnYW4lMjBzYWxhZCUyMGJvd2x8ZW58MHx8MHx8fDA%3D",
        price: 0.01
    },
    {
        id: 3,
        name: "Pesto Pasta",
        urlImage:
        "https://images.unsplash.com/photo-1616299908398-9af1134ad522?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UGVzdG8lMjBQYXN0YXxlbnwwfHwwfHx8MA%3D%3D",
        price: 0.01,
    },
    {
        id: 4,
        name: "Udon Salad",
        urlImage:
        "https://images.unsplash.com/photo-1670944316338-40c256cb144e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFVkb24lMjBTYWxhZHxlbnwwfHwwfHx8MA%3D%3D",
        price: 0.01,
    },
    {
        id: 5,
        name: "Premium Food",
        urlImage:
        "https://plus.unsplash.com/premium_photo-1661432501995-2612dfa06f60?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fFByZW1pdW0lMjBGb29kfGVufDB8fDB8fHww",
        price: 0.01,
    },
    {
        id: 6,
        name: "Cool Drink",
        urlImage:
        "https://images.unsplash.com/photo-1696061357283-03ab1e29e54d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fENvb2wlMjBEcmlua3xlbnwwfHwwfHx8MA%3D%3D",
        price: 0.01,
    },
]

const Products = () => {
  return (
    <div className="grid">
      {products.map((product) => (
        <Product key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Products;