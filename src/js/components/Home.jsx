import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {
	return (
		<>
			<Navbar />

			<main className="container">
				<Jumbotron />
				<div className="row">
					<Card
						imageUrl="https://via.placeholder.com/500x325"
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
						buttonText="Find Out More!"
					/>

					<Card
						imageUrl="https://via.placeholder.com/500x325"
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto."
						buttonText="Find Out More!"
					/>

					<Card
						imageUrl="https://via.placeholder.com/500x325"
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente esse necessitatibus neque."
						buttonText="Find Out More!"
					/>

					<Card
						imageUrl="https://via.placeholder.com/500x325"
						title="Card title"
						text="Lorem ipsum dolor sit amet, consectetur adipisicing elit. Explicabo magni sapiente, tempore debitis beatae culpa natus architecto."
						buttonText="Find Out More!"
					/>
				</div>
			</main>
			<Footer />
		</>
	);
};

export default Home;