import React, { useEffect, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchItemsStart, resetItems ,deleteItemStart} from "../features/items/itemsSlice";
import AddItem from "./AddItem";

import { FaTrash } from "react-icons/fa"; // Install react-icons if you want
const LIMIT = 10;

const ItemList = () => {
  const dispatch = useDispatch();
  const { data, loading, hasMore } = useSelector((state) => state.items);
  const loader = useRef();

  useEffect(() => {
    dispatch(resetItems());
    dispatch(fetchItemsStart({ limit: LIMIT }));
  }, [dispatch]);

  const handleObserver = useCallback(
    (entries) => {
      const target = entries[0];
      // if (target.isIntersecting && hasMore && !loading) {
      //   dispatch(fetchItemsStart({ limit: LIMIT }));
      // }
    },
    [dispatch, hasMore, loading]
  );

  useEffect(() => {
    const option = { root: null, rootMargin: "20px", threshold: 1.0 };
    const observer = new IntersectionObserver(handleObserver, option);
    if (loader.current) observer.observe(loader.current);
    return () => observer.disconnect();
  }, [handleObserver]);

  const handleAdd = () => {
    dispatch(resetItems());
    // dispatch(fetchItemsStart({ limit: LIMIT }));
  };

 return (
  <div className="container-fluid">
    <AddItem onAdd={handleAdd} />

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
      }}
    >
         {data.length === 0 && !loading && (
    <p style={{ width: "100%", textAlign: "center", fontWeight: "bold", padding: "20px" }}>
      No data available.
    </p>
  )}
      {data.map((item) => (
        <div
          key={item._id}
          style={{
            position: "relative",
            flexBasis: "30%",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
            padding: "10px",
            marginBottom: "20px",
            transition: "box-shadow 0.3s",
          }}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.15)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          <h3>{item.title}</h3>
          <p>{item.description}</p>

          {/* Delete icon */}
          <FaTrash
            onClick={() => dispatch(deleteItemStart(item._id))}
            style={{
              position: "absolute",
              top: 8,
              right: 8,
              cursor: "pointer",
              color: "#c00",
            //   opacity: 0,
              transition: "opacity 0.3s",
            }}
            className="delete-icon"
            title="Delete item"
          />
        </div>
      ))}
    </div>

    <div ref={loader}>{loading && <p>Loading...</p>}</div>

    <style>
      {`
        div[position="relative"]:hover .delete-icon {
          opacity: 1 !important;
        }
      `}
    </style>
  </div>
);};

export default ItemList;
