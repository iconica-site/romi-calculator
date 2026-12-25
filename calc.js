// Copyright (c) 2026. SPDX-License-Identifier: MIT
(function (root) {
  "use strict";
  function calculate(input) {
    const limits = {
      media: 1e12, management: 1e12, setup: 1e12,
      leads: 1e9, orders: 1e9, average: 1e12, margin: 100
    };
    const errors = {};
    const data = {};
    for (const [key, limit] of Object.entries(limits)) {
      const raw = input[key];
      const n = typeof raw === "number" ? raw : (typeof raw === "string" && raw.trim() !== "" ? Number(raw) : NaN);
      if (!Number.isFinite(n) || n < 0 || n > limit || (["leads", "orders"].includes(key) && !Number.isInteger(n))) {
        errors[key] = true;
      } else data[key] = n;
    }
    if (!errors.leads && !errors.orders && data.orders > data.leads) errors.orders = true;
    if (Object.keys(errors).length) return { errors };
    const {media, management, setup, leads, orders, average, margin} = data;
    const cost = media + management + setup;
    const grossPerOrder = average * margin / 100;
    const gross = orders * grossPerOrder;
    const revenue = orders * average;
    const net = gross - cost;
    const conversion = leads > 0 ? orders / leads : null;
    return {
      cost, grossPerOrder, gross, revenue, net, conversion,
      romi: cost > 0 ? net / cost : null,
      cpl: leads > 0 ? cost / leads : null,
      maxCpl: conversion !== null ? conversion * grossPerOrder : null,
      breakEven: leads > 0 && grossPerOrder > 0 ? cost / (leads * grossPerOrder) : null
    };
  }
  if (typeof module !== "undefined" && module.exports) module.exports = { calculate };
  else root.ROMI = { calculate };
}(typeof globalThis !== "undefined" ? globalThis : this));
