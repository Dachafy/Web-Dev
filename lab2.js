const API_BASE = "https://corsproxy.io/?https://cambo-gazetteer.manethpak.dev/api/v1";

const selects = {
    province: document.getElementById('province'),
    district: document.getElementById('district'),
    commune: document.getElementById('commune'),
    village: document.getElementById('village')
};

function resetBelow(level) {
    const levels = ['province', 'district', 'commune', 'village'];
    const index = levels.indexOf(level);
    
    for (let i = index + 1; i < levels.length; i++) {
        const key = levels[i];
        selects[key].innerHTML = `<option value="" disabled selected>Select ${key.charAt(0).toUpperCase() + key.slice(1)}</option>`;
        selects[key].disabled = true;
    }
}

function populateSelect(element, data, placeholder) {
    element.innerHTML = `<option value="" disabled selected>${placeholder}</option>`;
    data.forEach(item => {
        const name = item.name_en || item.name_km;
        const option = new Option(`${name} (${item.name_km})`, item.code);
        element.add(option);
    });
    element.disabled = false;
}

async function fetchProvinces() {
    try {
        const response = await fetch(`${API_BASE}/provinces`);
        const result = await response.json();
        populateSelect(selects.province, result.data, "Select Province");
    } catch (error) {
        console.error("Error fetching provinces:", error);
    }
}

selects.province.addEventListener('change', async (e) => {
    resetBelow('province');
    try {
        const response = await fetch(`${API_BASE}/districts?province_code=${e.target.value}`);
        const result = await response.json();
        populateSelect(selects.district, result.data, "Select District");
    } catch (error) {
        console.error("Error fetching districts:", error);
    }
});

selects.district.addEventListener('change', async (e) => {
    resetBelow('district');
    try {
        const response = await fetch(`${API_BASE}/communes?district_code=${e.target.value}`);
        const result = await response.json();
        populateSelect(selects.commune, result.data, "Select Commune");
    } catch (error) {
        console.error("Error fetching communes:", error);
    }
});

selects.commune.addEventListener('change', async (e) => {
    resetBelow('commune');
    try {
        const response = await fetch(`${API_BASE}/villages?commune_code=${e.target.value}`);
        const result = await response.json();
        populateSelect(selects.village, result.data, "Select Village");
    } catch (error) {
        console.error("Error fetching villages:", error);
    }
});


fetchProvinces();