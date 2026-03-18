// Initialize storage
let reports = JSON.parse(localStorage.getItem('powerReports')) || [];
let map, marker;
let selectedLat = null, selectedLng = null;

// ========== AREA HIERARCHY DATA FOR TAMIL NADU ==========
const areaData = {
    "Chennai": {
        "Egmore": {
            "Chetpet": ["Chetpet Colony", "Kilpauk", "Kellys", "Taylor's Road"],
            "Nungambakkam": ["Nungambakkam High Road", "College Road", "Sterns Road", "Haddows Road"],
            "Purasaiwalkam": ["Purasaiwalkam High Road", "Oranges Colony", "Buckingham Canal"]
        },
        "Tondiarpet": {
            "Royapuram": ["Royapuram Market", "Rajah Annamalai Puram", "Mannady"],
            "Kasimedu": ["Kasimedu Colony", "Fishing Harbour", "New Washermanpet"],
            "Old Washermanpet": ["Mint Street", "Thambu Chetty Street", "Kothawal Chavadi"]
        },
        "Mylapore": {
            "Mylapore": ["Mylapore Colony", "Kutchery Road", "Luz Church Road"],
            "Mandaveli": ["Mandaveli Colony", "Venkateswara Nagar"],
            "Alwarpet": ["Alwarpet Colony", "Cenotaph Road"]
        }
    },
    "Coimbatore": {
        "Coimbatore North": {
            "Vadavalli": ["IOB Colony", "Lakshmi Mills Colony", "Vadavalli Main Road", "Maruthamalai Road"],
            "Peelamedu": ["Peelamedu Colony", "Avinashi Road", "SITRA", "Chinnavedampatti"],
            "Ganapathy": ["Ganapathy Colony", "Kovilmedu", "Sanganoor", "Vilankurichi"]
        },
        "Coimbatore South": {
            "Singanallur": ["Singanallur Colony", "Trichy Road", "Kallimadai", "Pappanaickenpalayam"],
            "Sulur": ["Sulur Colony", "Sulur Main Road", "Kavundampalayam", "Irugur"],
            "Podanur": ["Podanur Colony", "Podanur Main Road", "Madukkarai"]
        }
    },
    "Madurai": {
        "Madurai North": {
            "Anna Nagar": ["Anna Nagar Colony", "KK Nagar", "TVS Nagar", "Viswas Nagar"],
            "KK Nagar": ["KK Nagar East", "KK Nagar West", "MGR Nagar"],
            "Villapuram": ["Villapuram Colony", "Villapuram Housing Board"]
        },
        "Madurai South": {
            "Simmakkal": ["Simmakkal Colony", "Town Hall Road", "North Chithirai Street"],
            "Goripalayam": ["Goripalayam Colony", "Palace Road", "Dindigul Road"],
            "Thiruparankundram": ["Thiruparankundram Colony", "Temple Road"]
        }
    },
    "Tiruchirappalli": {
        "Tiruchirappalli East": {
            "Srirangam": ["Srirangam Colony", "Amma Mandapam", "Mukkombu"],
            "Thillai Nagar": ["Thillai Nagar Colony", "Williams Road", "Salai Road"]
        },
        "Tiruchirappalli West": {
            "Crawford": ["Crawford Colony", "Puthur", "K.K. Nagar"],
            "Golden Rock": ["Golden Rock Colony", "Ponmalai", "Railway Colony"]
        }
    },
    "Salem": {
        "Salem East": {
            "Fairlands": ["Fairlands Colony", "Salem Main Road", "Cherry Road"],
            "Hasthampatti": ["Hasthampatti Colony", "Five Roads", "Omalur Road"]
        },
        "Salem West": {
            "Gugai": ["Gugai Colony", "Junction", "Saradha College Road"],
            "Ammapet": ["Ammapet Colony", "Mettur Road"]
        }
    },
    "Tirunelveli": {
        "Tirunelveli Town": {
            "Palayamkottai": ["Palayamkottai Colony", "Market Road", "St. Xavier's College"],
            "Melapalayam": ["Melapalayam Colony", "Bypass Road", "Pettai"]
        }
    },
    "Vellore": {
        "Vellore Fort": {
            "Katpadi": ["Katpadi Colony", "VIT Road", "Sathuvachari"],
            "Sathuvachari": ["Sathuvachari Colony", "Mottupalli", "Bagayam"]
        }
    },
    "Erode": {
        "Erode East": {
            "Brough Road": ["Brough Road Colony", "Gandhi Nagar", "Municipal Colony"],
            "Veerappanchatram": ["Veerappanchatram Colony", "Perundurai Road", "Poondurai"]
        }
    },
    "Thoothukkudi": {
        "Thoothukkudi Town": {
            "Millerpuram": ["Millerpuram Colony", "Beach Road", "Palayamkottai"],
            "Palayamkottai": ["Palayamkottai Colony", "Market", "TVS Nagar"]
        }
    },
    "Kanniyakumari": {
        "Kanniyakumari Town": {
            "Nagercoil": ["Nagercoil Colony", "Market Road", "Vetturnimadam"],
            "Kanyakumari": ["Kanyakumari Colony", "Beach Road", "Vivekanandapuram"]
        }
    },
    "Dindigul": {
        "Dindigul Town": {
            "Batlagundu": ["Batlagundu Colony", "Palani Road", "Natham Road"],
            "Vedasandur": ["Vedasandur Colony", "Vedasandur Main Road"]
        }
    }
};

// ========== EB OFFICE MAPPING ==========
const ebOfficeMapping = {
    // Coimbatore Region
    "Vadavalli": {
        name: "IOB Colony EB Office",
        district: "Coimbatore",
        address: "IOB Colony, Vadavalli, Coimbatore",
        incharge: "JE - Vadavalli Section"
    },
    "IOB Colony": {
        name: "IOB Colony EB Office",
        district: "Coimbatore",
        address: "IOB Colony, Vadavalli, Coimbatore",
        incharge: "JE - Vadavalli Section"
    },
    "Peelamedu": {
        name: "Peelamedu EB Office",
        district: "Coimbatore",
        address: "Avinashi Road, Peelamedu, Coimbatore",
        incharge: "JE - Peelamedu Section"
    },
    "Ganapathy": {
        name: "Ganapathy EB Office",
        district: "Coimbatore",
        address: "Ganapathy, Coimbatore",
        incharge: "JE - Ganapathy Section"
    },
    
    // Erode Region
    "Perundurai": {
        name: "Erode EB Office",
        district: "Erode",
        address: "Perundurai Road, Erode",
        incharge: "JE - Perundurai Section"
    },
    "Brough Road": {
        name: "Erode EB Office",
        district: "Erode",
        address: "Brough Road, Erode",
        incharge: "JE - Erode Town"
    },
    
    // Dindigul Region
    "Batlagundu": {
        name: "Dindigul EB Office",
        district: "Dindigul",
        address: "Batlagundu Main Road, Dindigul",
        incharge: "JE - Batlagundu Section"
    },
    "Vedasandur": {
        name: "Dindigul EB Office",
        district: "Dindigul",
        address: "Vedasandur, Dindigul",
        incharge: "JE - Vedasandur Section"
    },
    
    // Madurai Region
    "Anna Nagar": {
        name: "Madurai EB Office",
        district: "Madurai",
        address: "Anna Nagar, Madurai",
        incharge: "JE - Anna Nagar"
    },
    "KK Nagar": {
        name: "Madurai EB Office",
        district: "Madurai",
        address: "KK Nagar, Madurai",
        incharge: "JE - KK Nagar"
    },
    
    // Chennai Region
    "Chetpet": {
        name: "Chennai EB Office - North",
        district: "Chennai",
        address: "Chetpet, Chennai",
        incharge: "AE - Chennai North"
    },
    "Nungambakkam": {
        name: "Chennai EB Office - Central",
        district: "Chennai",
        address: "Nungambakkam, Chennai",
        incharge: "AE - Chennai Central"
    },
    
    // Default fallback
    "default": {
        name: "Nearest EB Office",
        district: "Unknown",
        address: "Contact local EB office",
        incharge: "Duty Officer"
    }
};

// ========== STAFF ASSIGNMENT MAPPING ==========
const staffAssignment = {
    // Coimbatore Region
    "Vadavalli": {
        staffIds: ["EB001", "EB002"],
        office: "Vadavalli EB Section",
        supervisor: "Mr. Kumar"
    },
    "IOB Colony": {
        staffIds: ["EB001", "EB002"],
        office: "Vadavalli EB Section",
        supervisor: "Mr. Kumar"
    },
    "Peelamedu": {
        staffIds: ["EB003", "EB004"],
        office: "Peelamedu EB Section",
        supervisor: "Mrs. Lakshmi"
    },
    "Ganapathy": {
        staffIds: ["EB005"],
        office: "Ganapathy EB Section",
        supervisor: "Mr. Rajesh"
    },
    
    // Erode Region
    "Perundurai": {
        staffIds: ["EB006", "EB007"],
        office: "Perundurai EB Section",
        supervisor: "Mr. Siva"
    },
    "Brough Road": {
        staffIds: ["EB006", "EB007"],
        office: "Perundurai EB Section",
        supervisor: "Mr. Siva"
    },
    
    // Dindigul Region
    "Batlagundu": {
        staffIds: ["EB008"],
        office: "Batlagundu EB Section",
        supervisor: "Mrs. Meena"
    },
    "Vedasandur": {
        staffIds: ["EB008"],
        office: "Batlagundu EB Section",
        supervisor: "Mrs. Meena"
    },
    
    // Madurai Region
    "Anna Nagar": {
        staffIds: ["EB009", "EB010"],
        office: "Anna Nagar EB Section",
        supervisor: "Mr. Prakash"
    },
    "KK Nagar": {
        staffIds: ["EB011"],
        office: "KK Nagar EB Section",
        supervisor: "Mrs. Geetha"
    },
    
    // Chennai Region
    "Chetpet": {
        staffIds: ["EB012", "EB013"],
        office: "Chetpet EB Section",
        supervisor: "Mr. David"
    },
    "Nungambakkam": {
        staffIds: ["EB014"],
        office: "Nungambakkam EB Section",
        supervisor: "Mrs. Sheela"
    },
    
    // Default fallback
    "default": {
        staffIds: ["EB999"],
        office: "Central EB Office",
        supervisor: "Duty Officer"
    }
};

// ========== DISTRICT ROUTING ==========
const districtRouting = {
    "Chennai": "chennai",
    "Coimbatore": "coimbatore",
    "Madurai": "madurai",
    "Tiruchirappalli": "trichy",
    "Salem": "salem",
    "Tirunelveli": "tirunelveli",
    "Vellore": "vellore",
    "Erode": "erode",
    "Thoothukkudi": "thoothukkudi",
    "Kanniyakumari": "kanyakumari",
    "Dindigul": "dindigul",
    "Thanjavur": "thanjavur",
    "Nagapattinam": "nagapattinam",
    "Cuddalore": "cuddalore",
    "Viluppuram": "viluppuram",
    "Kanchipuram": "kanchipuram",
    "Tiruvallur": "tiruvallur",
    "Krishnagiri": "krishnagiri",
    "Dharmapuri": "dharmapuri",
    "Namakkal": "namakkal",
    "Karur": "karur",
    "Perambalur": "perambalur",
    "Ariyalur": "ariyalur",
    "Pudukkottai": "pudukkottai",
    "Sivaganga": "sivaganga",
    "Ramanathapuram": "ramanathapuram",
    "Virudhunagar": "virudhunagar",
    "Theni": "theni",
    "Tenkasi": "tenkasi",
    "Nilgiris": "nilgiris",
    "Tiruppur": "tiruppur",
    "Chengalpattu": "chengalpattu",
    "Ranipet": "ranipet",
    "Tirupathur": "tirupathur",
    "Mayiladuthurai": "mayiladuthurai",
    "Kallakurichi": "kallakurichi",
    "default": "central"
};

// Get EB office based on location
function getEBOffice(colony, town) {
    if (ebOfficeMapping[colony]) return ebOfficeMapping[colony];
    if (ebOfficeMapping[town]) return ebOfficeMapping[town];
    return ebOfficeMapping.default;
}

// Get assigned staff based on area
function getAssignedStaff(areaName, streetName) {
    if (staffAssignment[areaName]) return staffAssignment[areaName];
    for (let key in staffAssignment) {
        if (streetName && streetName.includes(key)) {
            return staffAssignment[key];
        }
    }
    return staffAssignment.default;
}

// Get staff website URL for a district
function getStaffWebsiteUrl(district) {
    const route = districtRouting[district] || districtRouting.default;
    return `/staff-websites/${route}/index.html`;
}

// Initialize map on page load
window.onload = function() {
    initializeMap();
    loadReports();
    disableSubmitUntilLocation();
    initializeDropdowns();
};

// Initialize dropdowns
function initializeDropdowns() {
    loadDistricts();
    
    const districtSelect = document.getElementById('district');
    const talukSelect = document.getElementById('taluk');
    const townSelect = document.getElementById('town');
    const colonySelect = document.getElementById('colony');
    
    if (districtSelect) districtSelect.addEventListener('change', loadTaluks);
    if (talukSelect) talukSelect.addEventListener('change', loadTowns);
    if (townSelect) townSelect.addEventListener('change', loadColonies);
}

// Load districts into dropdown
function loadDistricts() {
    const select = document.getElementById('district');
    if (!select) return;
    
    select.innerHTML = '<option value="">-- Select District --</option>';
    
    Object.keys(areaData).sort().forEach(district => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        select.appendChild(option);
    });
}

// Load taluks based on selected district
function loadTaluks() {
    const district = document.getElementById('district').value;
    const talukSelect = document.getElementById('taluk');
    const townSelect = document.getElementById('town');
    const colonySelect = document.getElementById('colony');
    
    if (!talukSelect || !townSelect || !colonySelect) return;
    
    talukSelect.innerHTML = '<option value="">-- Select Taluk --</option>';
    townSelect.innerHTML = '<option value="">-- First select Taluk --</option>';
    colonySelect.innerHTML = '<option value="">-- First select Town --</option>';
    
    townSelect.disabled = true;
    colonySelect.disabled = true;
    
    if (!district) {
        talukSelect.disabled = true;
        return;
    }
    
    talukSelect.disabled = false;
    
    Object.keys(areaData[district]).sort().forEach(taluk => {
        const option = document.createElement('option');
        option.value = taluk;
        option.textContent = taluk;
        talukSelect.appendChild(option);
    });
}

// Load towns based on selected taluk
function loadTowns() {
    const district = document.getElementById('district').value;
    const taluk = document.getElementById('taluk').value;
    const townSelect = document.getElementById('town');
    const colonySelect = document.getElementById('colony');
    
    if (!townSelect || !colonySelect) return;
    
    colonySelect.innerHTML = '<option value="">-- First select Town --</option>';
    colonySelect.disabled = true;
    
    if (!district || !taluk) {
        townSelect.innerHTML = '<option value="">-- First select Taluk --</option>';
        townSelect.disabled = true;
        return;
    }
    
    townSelect.innerHTML = '<option value="">-- Select Town --</option>';
    townSelect.disabled = false;
    
    Object.keys(areaData[district][taluk]).sort().forEach(town => {
        const option = document.createElement('option');
        option.value = town;
        option.textContent = town;
        townSelect.appendChild(option);
    });
}

// Load colonies based on selected town
function loadColonies() {
    const district = document.getElementById('district').value;
    const taluk = document.getElementById('taluk').value;
    const town = document.getElementById('town').value;
    const colonySelect = document.getElementById('colony');
    
    if (!colonySelect) return;
    
    if (!district || !taluk || !town) {
        colonySelect.innerHTML = '<option value="">-- First select Town --</option>';
        colonySelect.disabled = true;
        return;
    }
    
    colonySelect.innerHTML = '<option value="">-- Select Colony --</option>';
    colonySelect.disabled = false;
    
    areaData[district][taluk][town].sort().forEach(colony => {
        const option = document.createElement('option');
        option.value = colony;
        option.textContent = colony;
        colonySelect.appendChild(option);
    });
}

// Disable submit button until location is selected
function disableSubmitUntilLocation() {
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.5';
    }
}

// Enable submit button
function enableSubmit() {
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
    }
}

// Initialize live map
function initializeMap() {
    map = L.map('liveMap').setView([10.7905, 78.7047], 7);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
    }).addTo(map);
    
    map.on('click', function(e) {
        const lat = e.latlng.lat;
        const lng = e.latlng.lng;
        
        selectedLat = lat;
        selectedLng = lng;
        
        document.getElementById('latitude').value = lat;
        document.getElementById('longitude').value = lng;
        
        if (marker) map.removeLayer(marker);
        
        marker = L.marker([lat, lng]).addTo(map)
            .bindPopup('📍 Selected Location')
            .openPopup();
        
        getLocationDetails(lat, lng);
    });
}

// Get location details from coordinates
function getLocationDetails(lat, lng) {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`;
    
    document.getElementById('mapStatus').innerHTML = '🔍 Getting location details...';
    document.getElementById('mapStatus').style.background = '#fff3cd';
    document.getElementById('mapStatus').style.color = '#856404';
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            let district = '';
            let areaName = '';
            let streetName = '';
            let fullAddress = data.display_name || '';
            
            if (data.address) {
                district = data.address.state_district || 
                          data.address.district || 
                          data.address.county ||
                          data.address.city ||
                          data.address.town ||
                          getDistrictFromCoordinates(lat, lng);
                
                district = district.replace(' District', '').replace(' district', '');
                
                areaName = data.address.suburb || 
                          data.address.neighbourhood || 
                          data.address.hamlet ||
                          data.address.village ||
                          data.address.town ||
                          data.address.city_district ||
                          data.address.locality ||
                          'Unknown Area';
                
                streetName = data.address.road || 
                            data.address.path || 
                            data.address.street ||
                            data.address.lane ||
                            data.address.footway ||
                            '';
                
                if (!streetName) {
                    streetName = data.address.amenity || 
                                data.address.shop || 
                                data.address.building ||
                                'Near ' + areaName;
                }
                
                if (!streetName) streetName = areaName;
                
                document.getElementById('district').value = district;
                document.getElementById('areaName').value = areaName;
                document.getElementById('streetName').value = streetName;
                document.getElementById('fullAddress').value = fullAddress;
                
                const ebOffice = getEBOffice(areaName, streetName);
                const ebOfficeField = document.getElementById('ebOffice');
                if (ebOfficeField) ebOfficeField.value = ebOffice.name;
                
                document.getElementById('mapStatus').innerHTML = `
                    <strong>✅ Location Selected Successfully!</strong><br>
                    📍 District: ${district}<br>
                    🏘️ Area/Nagar: ${areaName}<br>
                    🛣️ Street: ${streetName}<br>
                    📊 Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}
                `;
                document.getElementById('mapStatus').style.background = '#e8f5e8';
                document.getElementById('mapStatus').style.color = '#2e7d32';
                
                enableSubmit();
            }
        })
        .catch(error => {
            console.error('Error getting location:', error);
            
            const district = getDistrictFromCoordinates(lat, lng);
            
            document.getElementById('district').value = district;
            document.getElementById('areaName').value = 'Unknown Area (Click to edit)';
            document.getElementById('streetName').value = 'Unknown Street (Click to edit)';
            
            document.getElementById('mapStatus').innerHTML = `
                ⚠️ Partial location data available<br>
                📍 District: ${district}<br>
                📊 Coordinates: ${lat.toFixed(6)}, ${lng.toFixed(6)}<br>
                <small>Please verify and edit if needed</small>
            `;
            document.getElementById('mapStatus').style.background = '#fff3cd';
            document.getElementById('mapStatus').style.color = '#856404';
            
            enableSubmit();
        });
}

// Fallback function to get district from coordinates
function getDistrictFromCoordinates(lat, lng) {
    if (lat > 13.0) return 'Chennai';
    if (lat > 11.5 && lat < 13.0 && lng > 77.5) return 'Vellore';
    if (lat > 11.0 && lat < 12.0 && lng > 77.0) return 'Coimbatore';
    if (lat > 9.5 && lat < 10.5 && lng > 78.0) return 'Madurai';
    if (lat > 8.0 && lat < 9.0 && lng > 77.5) return 'Kanniyakumari';
    return 'Tiruchirappalli';
}

// ========== IMAGE VALIDATION ==========
async function validateImage(file) {
    return new Promise((resolve) => {
        const statusDiv = document.getElementById('imageValidationStatus');
        statusDiv.innerHTML = '🔍 Analyzing image... Please wait.';
        statusDiv.style.display = 'block';
        statusDiv.style.background = '#fff3cd';
        statusDiv.style.color = '#856404';
        
        const img = new Image();
        img.src = URL.createObjectURL(file);
        
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0, img.width, img.height);
            
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imageData.data;
            
            let greenPixels = 0;
            let darkPixels = 0;
            let verticalLines = 0;
            let totalPixels = canvas.width * canvas.height;
            
            for (let i = 0; i < data.length; i += 40) {
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                
                if (g > r && g > b && g > 100) greenPixels++;
                if (r < 80 && g < 80 && b < 80) darkPixels++;
                
                if (i % 100 === 0 && i + 3 < data.length) {
                    const nextR = data[i + 4];
                    const nextG = data[i + 5];
                    const nextB = data[i + 6];
                    
                    if (r < 50 && g < 50 && b < 50 && 
                        nextR < 50 && nextG < 50 && nextB < 50) {
                        verticalLines++;
                    }
                }
            }
            
            const greenPercentage = (greenPixels / (totalPixels / 40)) * 100;
            const darkPercentage = (darkPixels / (totalPixels / 40)) * 100;
            
            const hasTrees = greenPercentage > 15;
            const hasPowerElements = darkPercentage > 5 || verticalLines > 10;
            
            if (!hasTrees && !hasPowerElements) {
                statusDiv.innerHTML = '❌ Invalid: No trees or power lines detected.';
                statusDiv.style.background = '#f8d7da';
                statusDiv.style.color = '#721c24';
                resolve(false);
            } else if (!hasTrees) {
                statusDiv.innerHTML = '❌ Invalid: No trees detected.';
                statusDiv.style.background = '#f8d7da';
                statusDiv.style.color = '#721c24';
                resolve(false);
            } else if (!hasPowerElements) {
                statusDiv.innerHTML = '❌ Invalid: No power lines detected.';
                statusDiv.style.background = '#f8d7da';
                statusDiv.style.color = '#721c24';
                resolve(false);
            } else {
                statusDiv.innerHTML = '✅ Valid: Trees and power lines detected!';
                statusDiv.style.background = '#d4edda';
                statusDiv.style.color = '#155724';
                
                setTimeout(() => statusDiv.style.display = 'none', 3000);
                resolve(true);
            }
            
            URL.revokeObjectURL(img.src);
        };
        
        img.onerror = function() {
            statusDiv.innerHTML = '❌ Error loading image.';
            statusDiv.style.background = '#f8d7da';
            statusDiv.style.color = '#721c24';
            resolve(false);
        };
    });
}

// Image preview with validation
document.getElementById('imageUpload').addEventListener('change', async function(e) {
    const preview = document.getElementById('imagePreview');
    const file = e.target.files[0];
    const submitBtn = document.getElementById('submitBtn');
    
    preview.innerHTML = '';
    preview.style.display = 'none';
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.5';
    
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        alert('File too large! Please upload image less than 5MB.');
        e.target.value = '';
        return;
    }
    
    if (!file.type.startsWith('image/')) {
        alert('Please upload only image files.');
        e.target.value = '';
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        preview.innerHTML = `<img src="${e.target.result}" alt="Preview" style="max-width: 200px;">`;
        preview.style.display = 'block';
    };
    reader.readAsDataURL(file);
    
    const isValid = await validateImage(file);
    
    if (isValid) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        e.target.dataset.validated = 'true';
    } else {
        e.target.value = '';
        preview.style.display = 'none';
        e.target.dataset.validated = 'false';
    }
});

// Generate unique report ID
function generateReportId() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 9000 + 1000);
    
    return `TNEB-${year}${month}${day}-${random}`;
}

// ========== MAIN FORM SUBMISSION HANDLER (SINGLE VERSION) ==========
document.getElementById('reportForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // VALIDATION CHECKS
    if (!selectedLat || !selectedLng) {
        alert('Please click on the map to select location first!');
        return;
    }
    
    const imageInput = document.getElementById('imageUpload');
    if (!imageInput.files || imageInput.files.length === 0) {
        alert('Please upload an image');
        return;
    }
    
    if (imageInput.dataset.validated !== 'true') {
        alert('Please wait for image validation');
        return;
    }
    
    // Get all form values
    const customerName = document.getElementById('customerName').value;
    const phoneNumber = document.getElementById('phoneNumber').value;
    const district = document.getElementById('district').value;
    const areaName = document.getElementById('areaName').value;
    const streetName = document.getElementById('streetName').value;
    const fullAddress = document.getElementById('fullAddress').value;
    const description = document.getElementById('description').value || 'No additional description';
    
    if (!customerName || !phoneNumber || !district || !areaName || !streetName) {
        alert('Please fill all required fields');
        return;
    }
    
    // Get assigned staff and EB office
    const assignedStaff = getAssignedStaff(areaName, streetName);
    const ebOffice = getEBOffice(areaName, streetName);
    const staffWebsite = getStaffWebsiteUrl(district);
    
    // Generate report ID
    const reportId = generateReportId();
    
    // Prepare report data
    const reportData = {
        id: reportId,
        customerName: customerName,
        phoneNumber: phoneNumber,
        district: district,
        areaName: areaName,
        streetName: streetName,
        fullAddress: fullAddress,
        latitude: selectedLat,
        longitude: selectedLng,
        description: description,
        date: new Date().toLocaleString(),
        status: 'pending',
        validated: true,
        validationMethod: 'AI Image Analysis',
        image: null,
        // EB Office fields
        ebOffice: ebOffice,
        // Staff assignment fields
        assignedTo: assignedStaff.staffIds,
        assignedOffice: assignedStaff.office,
        assignedSupervisor: assignedStaff.supervisor,
        assignedArea: areaName,
        // Routing information
        assignedDistrict: district,
        staffWebsite: staffWebsite,
        staffWebsiteRoute: districtRouting[district] || 'central'
    };
    
    // Handle image and save
    const imageFile = imageInput.files[0];
    const reader = new FileReader();
    
    reader.onload = function(e) {
        reportData.image = e.target.result;
        saveReport(reportData);
    };
    
    reader.readAsDataURL(imageFile);
});

// Save report
function saveReport(reportData) {
    reports.push(reportData);
    localStorage.setItem('powerReports', JSON.stringify(reports));
    
    document.getElementById('formContainer').style.display = 'none';
    document.getElementById('displayReportId').textContent = reportData.id;
    
    let ebOfficeHtml = '';
    if (reportData.ebOffice) {
        ebOfficeHtml = `<p><strong>🏢 Assigned EB Office:</strong> ${reportData.ebOffice.name}</p>`;
    }
    
    let staffHtml = '';
    if (reportData.assignedOffice) {
        staffHtml = `
            <p><strong>👥 Assigned Staff:</strong> ${reportData.assignedTo.join(', ')}</p>
            <p><strong>🏢 Office:</strong> ${reportData.assignedOffice}</p>
            <p><strong>👤 Supervisor:</strong> ${reportData.assignedSupervisor}</p>
        `;
    }
    
    let routingHtml = '';
    if (reportData.staffWebsite) {
        routingHtml = `<p><strong>🌐 Routed to:</strong> ${reportData.assignedDistrict} EB Office</p>`;
    }
    
    document.getElementById('submittedDetails').innerHTML = `
        <p><strong>📍 Location Details:</strong></p>
        <p>🏛️ District: ${reportData.district}</p>
        <p>🏘️ Area/Nagar: ${reportData.areaName}</p>
        <p>🛣️ Street: ${reportData.streetName}</p>
        <p>📌 Full Address: ${reportData.fullAddress || 'Not available'}</p>
        <p>📊 Coordinates: ${reportData.latitude.toFixed(6)}, ${reportData.longitude.toFixed(6)}</p>
        ${ebOfficeHtml}
        ${staffHtml}
        ${routingHtml}
        <p>👤 Name: ${reportData.customerName}</p>
        <p>📞 Phone: ${reportData.phoneNumber}</p>
        <p>📝 Description: ${reportData.description}</p>
        <p>📅 Date: ${reportData.date}</p>
        <p>✅ Image Validation: Passed</p>
    `;
    
    document.getElementById('resultContainer').style.display = 'block';
    
    // Reset form
    document.getElementById('reportForm').reset();
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('district').value = '';
    document.getElementById('areaName').value = '';
    document.getElementById('streetName').value = '';
    document.getElementById('latitude').value = '';
    document.getElementById('longitude').value = '';
    document.getElementById('fullAddress').value = '';
    
    if (document.getElementById('ebOffice')) {
        document.getElementById('ebOffice').value = '';
    }
    
    if (marker) {
        map.removeLayer(marker);
        marker = null;
    }
    
    selectedLat = null;
    selectedLng = null;
    
    disableSubmitUntilLocation();
    
    document.getElementById('mapStatus').innerHTML = '📍 Click anywhere on map to select new location';
    document.getElementById('mapStatus').style.background = '#e8f5e8';
    document.getElementById('mapStatus').style.color = '#2e7d32';
    
    console.log('Report saved:', reportData);
}

// Show new report form
function showNewForm() {
    document.getElementById('formContainer').style.display = 'block';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('trackContainer').style.display = 'none';
    document.getElementById('allReports').style.display = 'none';
    document.getElementById('mapStatus').innerHTML = '📍 Click anywhere on map to select location';
}

// Show track form
function showTrackForm() {
    document.getElementById('formContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('trackContainer').style.display = 'block';
    document.getElementById('allReports').style.display = 'none';
    document.getElementById('trackResult').innerHTML = '';
}

// Track report by ID
function trackReport() {
    const trackId = document.getElementById('trackReportId').value;
    const report = reports.find(r => r.id === trackId);
    
    const trackResult = document.getElementById('trackResult');
    
    if (report) {
        let ebOfficeHtml = '';
        if (report.ebOffice) {
            ebOfficeHtml = `<p><strong>🏢 EB Office:</strong> ${report.ebOffice.name}</p>`;
        }
        
        let staffHtml = '';
        if (report.assignedOffice) {
            staffHtml = `
                <p><strong>👥 Assigned Staff:</strong> ${report.assignedTo.join(', ')}</p>
                <p><strong>🏢 Office:</strong> ${report.assignedOffice}</p>
                <p><strong>👤 Supervisor:</strong> ${report.assignedSupervisor}</p>
            `;
        }
        
        trackResult.innerHTML = `
            <h3 style="color: #43cea2;">✅ Report Found!</h3>
            <p><strong>Report ID:</strong> ${report.id}</p>
            <p><strong>Name:</strong> ${report.customerName}</p>
            <p><strong>Phone:</strong> ${report.phoneNumber}</p>
            <p><strong>District:</strong> ${report.district}</p>
            <p><strong>Area:</strong> ${report.areaName}</p>
            <p><strong>Street:</strong> ${report.streetName}</p>
            <p><strong>Address:</strong> ${report.fullAddress || 'N/A'}</p>
            ${ebOfficeHtml}
            ${staffHtml}
            <p><strong>Coordinates:</strong> ${report.latitude?.toFixed(6)}, ${report.longitude?.toFixed(6)}</p>
            <p><strong>Description:</strong> ${report.description}</p>
            <p><strong>Date:</strong> ${report.date}</p>
            <p><strong>Status:</strong> <span style="color: #43cea2;">${report.status}</span></p>
            ${report.image ? `<p><img src="${report.image}" style="max-width: 200px;"></p>` : ''}
        `;
    } else {
        trackResult.innerHTML = '<p style="color: red;">❌ Report not found!</p>';
    }
}

// Show all reports
function showAllReports() {
    document.getElementById('formContainer').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'none';
    document.getElementById('trackContainer').style.display = 'none';
    document.getElementById('allReports').style.display = 'block';
    displayReportsList();
}

// Display reports list
function displayReportsList() {
    const reportsList = document.getElementById('reportsList');
    
    if (reports.length === 0) {
        reportsList.innerHTML = '<p>No reports submitted yet.</p>';
        return;
    }
    
    let html = '';
    reports.slice().reverse().forEach(report => {
        html += `
            <div class="report-item">
                <p><strong>ID:</strong> ${report.id}</p>
                <p><strong>Name:</strong> ${report.customerName}</p>
                <p><strong>District:</strong> ${report.district}</p>
                <p><strong>Area:</strong> ${report.areaName}</p>
                <p><strong>Status:</strong> <span style="color: #43cea2;">${report.status}</span></p>
                <p><strong>Date:</strong> ${report.date}</p>
            </div>
        `;
    });
    
    reportsList.innerHTML = html;
}

// Close reports view
function closeReports() {
    document.getElementById('allReports').style.display = 'none';
    showNewForm();
}

// Load reports from localStorage
function loadReports() {
    const stored = localStorage.getItem('powerReports');
    if (stored) reports = JSON.parse(stored);
}

// Make fields editable on double click
const districtField = document.getElementById('district');
if (districtField) {
    districtField.addEventListener('dblclick', function() {
        this.readOnly = false;
        this.style.backgroundColor = 'white';
    });
}

const areaNameField = document.getElementById('areaName');
if (areaNameField) {
    areaNameField.addEventListener('dblclick', function() {
        this.readOnly = false;
        this.style.backgroundColor = 'white';
    });
}

const streetNameField = document.getElementById('streetName');
if (streetNameField) {
    streetNameField.addEventListener('dblclick', function() {
        this.readOnly = false;
        this.style.backgroundColor = 'white';
    });
}