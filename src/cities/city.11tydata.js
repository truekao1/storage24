export default {
  eleventyComputed: {
    breadcrumbs(data) {
      const city = data.city;
      if (!city) return;
      return [
        { name: "Home", url: "/" },
        {
          name: `${city.city}, ${city.state}`,
          url: `/${String(city.state).toLowerCase()}/${city.citySlug}/`,
        },
      ];
    },
  },
};
