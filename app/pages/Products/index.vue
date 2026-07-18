<template></template>
<script setup lang="ts">
import { useProductsApi } from "~/composables/useProductsApi";
const { getProducts } = useProductsApi();

const { data: products, pending, error } = getProducts();
</script>
