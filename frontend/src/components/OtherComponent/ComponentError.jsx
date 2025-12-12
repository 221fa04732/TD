const ComponentError = () => {
  return (
    <div className="min-h-64 bg-gray-50 flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <div className="text-6xl mb-4">😞</div>
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Oops! Something went wrong
        </h1>
      </div>
    </div>
  );
};

export default ComponentError;