// GPS Tracker Script
let watchId = null;
let trackPoints = [];

const statusDiv = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const locationDiv = document.getElementById('location');
const mapDiv = document.getElementById('map');
const trackHistory = document.getElementById('trackHistory');

startBtn.addEventListener('click', startTracking);
stopBtn.addEventListener('click', stopTracking);

function startTracking() {
    if (!navigator.geolocation) {
        alert('Geolocation not supported');
        return;
    }

    statusDiv.textContent = 'Status: Tracking...';
    startBtn.disabled = true;
    stopBtn.disabled = false;

    watchId = navigator.geolocation.watchPosition(
        position => {
            const { latitude, longitude, accuracy } = position.coords;
            locationDiv.innerHTML = `
                <p>Lat: ${latitude.toFixed(6)}</p>
                <p>Lon: ${longitude.toFixed(6)}</p>
                <p>Accuracy: ${accuracy.toFixed(0)}m</p>
            `;

            // Update map (simple text-based for now, can integrate Leaflet later)
            mapDiv.innerHTML = `Map center: ${latitude}, ${longitude}`;

            // Add to track history
            trackPoints.push({ lat: latitude, lon: longitude, time: new Date().toLocaleTimeString() });
            updateTrackHistory();
        },
        error => {
            statusDiv.textContent = 'Error: ' + error.message;
        },
        {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
    );
}

function stopTracking() {
    if (watchId) {
        navigator.geolocation.clearWatch(watchId);
        watchId = null;
    }
    statusDiv.textContent = 'Status: Not tracking';
    startBtn.disabled = false;
    stopBtn.disabled = true;
}

function updateTrackHistory() {
    trackHistory.innerHTML = trackPoints.map(point =>
        `<li>${point.time}: ${point.lat.toFixed(4)}, ${point.lon.toFixed(4)}</li>`
    ).join('');
}

// Request permission on load (for HTTPS or localhost)
if ('permissions' in navigator) {
    navigator.permissions.query({ name: 'geolocation' }).then(result => {
        if (result.state === 'granted') {
            statusDiv.textContent = 'Status: Permission granted';
        } else if (result.state === 'prompt') {
            statusDiv.textContent = 'Status: Permission needed';
        }
    });
}
</xai: function_call >

    <xai:function_call name="create_file">
        <parameter name="absolute_path">e:/New folder/gps-tracker/README.md   </parameter></xai:function_call>
