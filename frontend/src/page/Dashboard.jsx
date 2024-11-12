import React from 'react';
import axios from 'axios';

const Dashboard = function ({ token, store, setStore }) {

  const reallySetStore = (newStore) => {
    axios.put('http://localhost:5005/store', {
      store: newStore,  
    }, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(function (response) {
      setStore(newStore);
    })
    .catch(function (error) {
      alert(error.response.data.error);
    });
  }

  const newDeck = () => {
    const newStore = { ...store };
    if (!('decks' in newStore)) {
      newStore['decks'] = [];
    }
    newStore['decks'].push({
      title: 'Hayden sucks',
    });
    reallySetStore(newStore);
  }

  return <>
      ALL YOUR STUFF! <br />
			<button onClick={newDeck}>New Deck</button>
			{store ? JSON.stringify(store) : 'Loading...'}
    </>;

};

export default Dashboard;
