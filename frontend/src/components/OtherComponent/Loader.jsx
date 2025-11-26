import { PropagateLoader } from "react-spinners";

function Loader() {
  return (
    <div className="sweet-loading w-full min-h-screen flex justify-center items-center">
      <PropagateLoader
        loading= 'true'
        color= "#0000FF"
        speedMultiplier='0.5'
        size={20}
        aria-label="Loading Spinner"
        data-testid="loader"
      />
    </div>
  );
}

export default Loader;