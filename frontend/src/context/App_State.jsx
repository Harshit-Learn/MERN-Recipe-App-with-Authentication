import React, { useEffect, useState } from "react";
import { AppContext } from "./App_Context";
import axios from "axios";

const App_State = (props) => {
  const url = "http://localhost:3000/api";

  //useState for Token
  const [token, setToken] = useState("");
  const [recipe, setrecipe] = useState([]);
  const [reload, setreload] = useState(true);
  const [savedRecipe, setsavedRecipe] = useState([]);
  const [user, setuser] = useState([]);
  const [userId, setuserId] = useState("");
  const [userRecipe, setuserRecipe] = useState([]);
  const [isAuthenticated, setisAuthenticated] = useState(false);

  //useEffect Hook
  useEffect(() => {
    const fetchRecipe = async () => {
      const api = await axios.get(`${url}/`, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      console.log(api.data.recipe);
      setrecipe(api.data.recipe);
    };
    fetchRecipe();
    getSavedRecipeById();
    profile();
    recipeByUser(userId);
  }, [token, userId, reload]);

  // Save token to Browser Storage
  useEffect(() => {
    if (token) {
      localStorage.setItem("token", token);
    }
    const tokenFromLocalStorage = localStorage.getItem("token", token);
    if (tokenFromLocalStorage) {
      setToken(tokenFromLocalStorage);
      setisAuthenticated(true)
    }
  }, [token, reload]);

  // register
  const register = async (name, email, password) => {
    const api = await axios.post(
      `${url}/register`,
      { name, email, password },
      {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      }
    );
    return api;
  };

  //Login
  const login = async (email, password) => {
    const api = await axios.post(
      `${url}/login`,
      {
        email,
        password,
      },
      {
        headers: { "Content-Type": "application/json" },
        withCredentials: true,
      }
    );
    setToken(api.data.token);
     setisAuthenticated(true)
    return api;
    // console.log("Login data", api);
  };

  // addRecipe
  const addRecipe = async (
    title,
    inst,
    ing1,
    ing2,
    ing3,
    ing4,
    qty1,
    qty2,
    qty3,
    qty4,
    imgUrl
  ) => {
    const api = await axios.post(
      `${url}/add`,
      {
        title,
        inst,
        ing1,
        ing2,
        ing3,
        ing4,
        qty1,
        qty2,
        qty3,
        qty4,
        imgUrl,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      }
    );
    setreload(!reload)
    return api;
  };

  // Get Recipe by ID
  const getRecipeById = async (id) => {
    const api = await axios.get(`${url}/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });
    console.log(api);
    return api;
  };

  // save Recipe By Id
  const savedRecipeById = async (id) => {
    const api = await axios.post(
      `${url}/${id}`,
      {},
      {
        headers: {
          "Content-Type": "application/json",
          Auth: token,
        },
        withCredentials: true,
      }
    );
    console.log(api);
    setreload(!reload);
    return api;
  };

  // getSaved recipe
  const getSavedRecipeById = async () => {
    const api = await axios.get(`${url}/saved`, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });
    console.log("getting saved recipe ", api.data.recipe);
    setsavedRecipe(api.data.recipe);
    // return api;
  };

  // profile
  const profile = async () => {
    const api = await axios.get(`${url}/user`, {
      headers: {
        "Content-Type": "application/json",
        Auth: token,
      },
      withCredentials: true,
    });
    // console.log("This is user profile ",api.data.user)
    setuserId(api.data.user._id);
    setuser(api.data.user);
  };

  // get recipe by userId
  const recipeByUser = async (id) => {
    const api = await axios.get(`${url}/user/${id}`, {
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });
    // console.log("user Specific recipe ",api)
    setuserRecipe(api.data.recipe);
  };

  //logout: Remove the Token from local storage
  const logOut = () => {
    localStorage.removeItem("token", token);
    setToken("");
    setisAuthenticated(false)
  };

  return (
    <AppContext.Provider
      value={{
        login,
        register,
        addRecipe,
        recipe,
        getRecipeById,
        savedRecipeById,
        savedRecipe,
        user,
        userRecipe,
        logOut,
        isAuthenticated,
        setisAuthenticated,
      }}
    >
      {props.children}
    </AppContext.Provider>
  );
};

export default App_State;
