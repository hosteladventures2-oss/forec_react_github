import React, { useEffect, useRef } from "react";
import { createChart, CandlestickSeries } from "lightweight-charts";

const Intro = ({ collection }) => {
  const chartContainer = useRef(null);

  useEffect(() => {
    const chart = createChart(chartContainer.current, {
      width: chartContainer.current.clientWidth,
      height: chartContainer.current.clientHeight,
      timeScale: {
        timeVisible: true,
        secondsVisible: true,
      },
    });

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor: "green",
      downColor: "red",
      wickUpColor: "green",
      wickDownColor: "red",
      priceFormat: {
        type: "price",
        precision: 5,
        minMove: 0.0001,
      },
    });

      let intervalId;

  const fetchData = async () => {
    try {
      const res = await fetch(
        `http://forexapi.atwebpages.com/json_files/${collection.currency}.json`,
        { cache: "no-store" }
      );

      const text = await res.text();
      if (!text) return;

      const data = JSON.parse(text);
      candleSeries.setData(data);
    } catch (err) {
      console.warn("Fetch skipped:", err.message);
    }
  };

  fetchData(); // initial load




    const handleResize = () => {
      chart.applyOptions({
        width: chartContainer.current.clientWidth,
        height: chartContainer.current.clientHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.remove();
    };
  }, [collection.currency]);

  return (
    <div
      ref={chartContainer}
      style={{ width: "100vw", height: "80vh" }}
    />
  );
};

export default Intro;
