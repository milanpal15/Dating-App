import React, {useEffect, useState} from 'react';
import Routes from './app/Navigations/Routes';
import {Provider} from 'react-redux';
import store from './redux/Store';

// const db = firebase.app().database(config.firebase.REALTIME_DATABASE_URL)

const App = () => {
  return (
    <>
      <Provider store={store}>
        <Routes />
      </Provider>
    </>
  );
};

export default App;
