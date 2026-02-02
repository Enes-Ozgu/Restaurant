import axios from "axios";

export default axios.create({
    baseURL:"https://api.yelp.com/v3/businesses",
    headers:{
        Authorization:'Bearer gjSwwS2CqoWMJtO8WO0Hsjxg_Y7PW5L7nrM4a-IreQfI422t5Hvw_-TU7p7VPzeuBoXSkKSxe2szdhYnFz0WyGaxu2U6vr_UnB5VS8Ww0ELmlblblPVP9ooh5E6paHYx'
        },
})