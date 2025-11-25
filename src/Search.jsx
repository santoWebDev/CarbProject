import { useState, useEffect } from 'react';
import './Search.css';
export default function Search() {

  const [query, setQuery] = useState('Pizza');
  const [cusines, setCuisine] = useState('');
  const [foodResults, setFoodResults] = useState([]);
  const [search_recipe, setSearch_recipe] = useState('');
  const [protein, setProtein] = useState();


  // for rendering default search results
  useEffect(() => {
    getSearchResults();
  }, [query]);

  // for fetching search results from API

  const getSearchResults = async () => {
    try {
      const response = await fetch(`https://api.spoonacular.com/recipes/complexSearch?apiKey=d36d1a424216474fa49ecd09ee9c655e&query=${query}`);
      const data = await response.json();
      setFoodResults(data.results || []);
    } catch (error) {
      console.error('Error fetching search results:', error);
    }
  };
  // for search input field and updating state
  // const updateSearchFunction = (e) => {
  //     console.log(e.target.value);    
  //     setSearch_recipe(e.target.value);
  // };

  // for Cuisine filter

  // const updatesearchCuisine = (e) => {
  //     console.log(e.target.value);
  //     setCuisine(e.target.value);
  // };
  // for handling form submission

  function handleSubmit(e) {
    e.preventDefault();
    // setQuery(`${search_recipe} ${cusines} ${protein}`.trim());
    setQuery(`${search_recipe ?? ''} ${cusines ?? ''} ${protein ?? ''}`.trim());
    
  }

  return (
    <>
      <div className='header'>
        <form className="search-row" onSubmit={handleSubmit} >
          <h1 className="carb">CARB MANAGER</h1>

          <input
            type="text"
            placeholder="Search for food item..."
            value={search_recipe}
            onChange={(e) => setSearch_recipe(e.target.value)}
          />

          <input
            type="text"
            placeholder="Search for Cuisines"
            value={cusines}

            onChange={(e) => setCuisine(e.target.value)}
          />

          <input
            style={{ margin: "10px", Width: "80px" }}
            type="number"
            value={protein}
            onChange={(e) => setProtein(e.target.value)}
          />

          <button type="submit" className="btn btn-primary">Search</button>
        </form>
      </div>

      <div className="food-results">

        <ul style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "20px", listStyleType: "none" }}>
          {foodResults.map((food) => (
            <li className="food-item"
              key={food.id}>
              <img src={food.image} style={{ borderRadius: "10px", maxWidth: "100%" }} alt={food.title} />
              <p>{food.title}</p>

            </li>
          ))}
        </ul>
      </div>
    </>
  );


}
