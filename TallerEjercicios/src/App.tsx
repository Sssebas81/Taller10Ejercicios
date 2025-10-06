import React from 'react';
import GreetingCard from './components/GreetingCard';
import LikeCounter from './components/LikeCounter';
import DigitalClock from './components/DigitalClock';
import CommentPreviewCard from './components/CommentPreviewCard';
import RegisterForm from './components/RegisterForm';
import ShoppingCart from './components/ShoppingCart';
import UserProfileCard from './components/UserProfileCard';
import TextSizeCard from './components/TextSizeCard';
import CategoryDropdown from './components/CategoryDropdown';
import ProductCardQuantity from './components/ProductCardQuantity';

function App() {
  return (
    <div style={{

      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      minHeight: "100vh",
      width: "100vw",
      backgroundColor: "#ffffff",
      overflowY: "auto"

    }}>

      <GreetingCard name='Sebastian' />
      <LikeCounter />
      <DigitalClock />
      <CommentPreviewCard />
      <RegisterForm />
      <ShoppingCart />
      <UserProfileCard />
      <TextSizeCard />
      <CategoryDropdown />
      <ProductCardQuantity />
    </div>
  )
}

export default App;
