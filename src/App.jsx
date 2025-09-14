import React, { useState } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import MenuView from './components/MenuView';
import IngredientsView from './components/IngredientsView';
import { mockDishes, mockIngredients, mealTypes } from './data/mockdata';

const App = () => {
  const [selectedMealType, setSelectedMealType] = useState('MAIN COURSE');
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [vegFilter, setVegFilter] = useState(true);
  const [nonVegFilter, setNonVegFilter] = useState(true);
  const navigate = useNavigate();

  
  const filteredDishes = mockDishes.filter(dish => {
    const matchesMealType = dish.mealType === selectedMealType;
    const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesVegFilter = (vegFilter && dish.type === 'VEG') || (nonVegFilter && dish.type === 'NON_VEG');
    
    return matchesMealType && matchesSearch && matchesVegFilter;
  });

  
  const getSelectedCountByMealType = (mealType) => {
    return selectedDishes.filter(dish => dish.mealType === mealType).length;
  };

  
  const getTotalSelectedCount = () => {
    return selectedDishes.length;
  };

  
  const addDish = (dish) => {
    if (!selectedDishes.find(d => d.id === dish.id)) {
      setSelectedDishes([...selectedDishes, dish]);
    }
  };

  
  const removeDish = (dishId) => {
    setSelectedDishes(selectedDishes.filter(d => d.id !== dishId));
  };

  
  const isDishSelected = (dishId) => {
    return selectedDishes.some(d => d.id === dishId);
  };

  
  const showIngredients = (dish) => {
    navigate(`/ingredients/${dish.id}`);
  };

  const getDishImage = (dish) => {
    return (
      dish.image ||
      dish.category?.image ||
      'https://placehold.co/300x200?text=No+Image'
    );
  };

 
  const handleBackToMenu = () => {
    navigate('/');
  };

  
  const handleContinue = () => {
    console.log('Continue clicked with selected dishes:', selectedDishes);
    
  };

  const IngredientsRoute = () => {
    const { id } = useParams();
    const dishId = Number(id);
    const dish = mockDishes.find(d => d.id === dishId) || null;
    const ingredients = dish ? (mockIngredients[dish.id] || []) : [];
    const selected = dish ? isDishSelected(dish.id) : false;
    return (
      <IngredientsView
        dish={dish}
        ingredients={ingredients}
        isSelected={selected}
        onBack={handleBackToMenu}
        onAddDish={addDish}
        onRemoveDish={removeDish}
        getDishImage={getDishImage}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route
          path="/"
          element={
            <MenuView
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              vegFilter={vegFilter}
              nonVegFilter={nonVegFilter}
              onVegChange={setVegFilter}
              onNonVegChange={setNonVegFilter}
              mealTypes={mealTypes}
              selectedMealType={selectedMealType}
              onMealTypeChange={setSelectedMealType}
              getSelectedCountByMealType={getSelectedCountByMealType}
              filteredDishes={filteredDishes}
              selectedDishes={selectedDishes}
              onAddDish={addDish}
              onRemoveDish={removeDish}
              onShowIngredients={showIngredients}
              getDishImage={getDishImage}
              getTotalSelectedCount={getTotalSelectedCount}
              onContinue={handleContinue}
            />
          }
        />
        <Route path="/ingredients/:id" element={<IngredientsRoute />} />
      </Routes>
    </div>
  );
};

export default App;