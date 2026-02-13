import Header from './components/Header'
import Main from './components/Main'
import ProductCard from './components/productCard'
import Header2 from './components/Header2'
import FeaturesCard from './components/FeaturesCard'
import Button from './components/Button'
import Footer from './components/Footer'


function App(){
  return (
    <div className='h-screen object-cover'>
<Header/>
      
      <Main  Image = {"./images/landing page.jpeg"} Name ={"The Holiday Collection"} Text={" → Beat Mariah to the punch"}/>
     
      <Header2/>
      <div className='flex flex-wrap gap-4 justify-center text-center cursor-pointer'>
      <ProductCard Image = {"./images/new.jpeg"} name={"New"}/>
      <ProductCard Image = {"./images/shoes.jpeg"} name={'Shoes'}/>
      <ProductCard Image = {"./images/date.jpeg"} name={'Date Night'}/>
      <ProductCard Image = {"./images/bestseller.jpeg"} name={'Bestsellers'}/>
      </div>
    
      <div className='w-full object-cover pt-10'>
        <Main Image={"./images/main2.jpeg"}  Name ={"→ Shop new"}  />
      </div>
     

      <div  className='flex flex-wrap gap-4 pt-20 justify-center  cursor-pointer'>
        <ProductCard  Image = {'./images/sweater.jpeg'} name = {'Irene Casmere Sweater & Scarf Set'} Text = {'€ 248'}/>
        <ProductCard  Image = {'./images/shoe piece.webp'} name = {'Chloe Two Piece'} Text = {'€ 348'}/>
        <ProductCard  Image = {'./images/heels.webp'} name = {'Stassie T-starp Pump'} Text = {'€ 348'}/>
        <ProductCard Image = {'./images/sweater.jpeg'} name = {'Zahara Dress'} Text = {'€ 398'}/>
      </div>
  
      <div className="flex justify-center mt-8">
        <Button />
      </div>

    
      <div className='w-full object-cover pt-10'>
        <Main  Image={"./images/main3.jpeg"}  >
        Reformation <span className='italic font-lg'>plus</span> Camillie Rowe
        </Main>
      </div>


      <div  className='flex flex-wrap gap-4 pt-20 justify-center  cursor-pointer'>
         <ProductCard  Image = {'./images/silk1.webp'} name = {'Bianca Silk Dress'} Text = {'€ 398'}/>
        <ProductCard  Image = {'./images/silk2.webp'} name = {'Bianca Silk Dress'} Text = {'€ 398'}/>
        <ProductCard  Image = {'./images/shoulder.webp'} name = {'Camillie Shoulder Bag'} Text = {'€ 448'}/>
        <ProductCard Image = {'./images/top.webp'} name = {'Felix Top'} Text = {'€ 158'}/>
      </div>

      <div className="flex justify-center mt-8">
        <Button />
      </div>

    <br></br>
      <FeaturesCard />
      <Footer />
    </div>      
  )
}

export default App