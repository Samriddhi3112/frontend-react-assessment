const Pagination = ({ total, limit, skip, setSkip }) => {

  const totalPages = Math.ceil(total / limit);
  const currentPage = skip / limit + 1;

  const handlePageChange = (page) => {
    setSkip((page - 1) * limit);
  };

  return (
    <div className="pagination">

      <button
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        ← Previous
      </button>

      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          className={currentPage === index + 1 ? "active-page" : ""}
          onClick={() => handlePageChange(index + 1)}
        >
          {index + 1}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Next →
      </button>

    </div>
  );
};

export default Pagination;