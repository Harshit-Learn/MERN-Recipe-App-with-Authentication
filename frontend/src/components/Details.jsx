import { useParams } from "react-router-dom";
import FetchRecipeById from "./FetchRecipeById";
const Detail = () => {

    //Searchbar me jo ID aayega useko lene ke liye , useParams()
  const { id } = useParams();

  return (
    <div>
      <FetchRecipeById id={id} />
    </div>
  );
};

export default Detail;