function updateNirayana() {
	matrix.fromNirayana = getEquatorialRotation()
	matrix.toNirayana = transpose(matrix.fromNirayana)}

function updateHorizontal() {
	matrix.fromHorizontal = mul(rotateZ(90 + param.sidereal), rotateX(90 - param.latitude))
	matrix.toHorizontal = transpose(matrix.fromHorizontal)}

function updateTime() {
	let t = param.time
	let [h, m] = toDMS(t / 15, 24)
	UI.timeValue.textContent = String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0")
	UI.timeSlider.value = t
	let jd = getJulianDay()
	param.julianDay = jd
	UI.julianDayValue.textContent = formatJulianDay(jd)
	UI.dayOfWeekValue.textContent = getDayOfWeek(jd, param.timeZone)
	let jc = (jd - 2451545) / 36525
	param.julianCentury = jc
	param.ayanamsa = getAyanamsa()
	UI.ayanamsaValue.textContent = formatSignedAngleDecimal(param.ayanamsa, 5)
	param.obliquity = getObliquity()
	UI.obliquityValue.textContent = formatSignedAngleDecimal(param.obliquity, 5)
	updateNirayana()
	param.sidereal = getSidereal()
	UI.siderealValue.textContent = formatHourAngle(param.sidereal, 2)
	updateHorizontal()
	geoObserver = getGeoObserver(param.sidereal, param.latitude, param.ayanamsa,
		param.obliquity, param.elevation)
	update.sky = true}

function updateMonthDay(yearDays = param.yearDays, month = param.month, day = param.day) {
	param.month = month
	param.day = day
	UI.monthDayValue.textContent = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul",
		"Aug", "Sep", "Oct", "Nov", "Dec"][month - 1] + " " + day
	param.dayOfYear = day
	let days = getMonthDays(yearDays)
	for(let i = 0; i < month - 1; i++) param.dayOfYear += days[i]
	UI.dayOfYearSlider.value = param.dayOfYear
	updateTime()}

function updateYear(year = param.year) {
	let y = year
	param.year = y
	UI.yearValue.textContent = y > 0 ? "AD " + y : Math.abs(y - 1) + " BC"
	UI.yearSlider.value = y
	param.yearDays = getYearDays()
	UI.dayOfYearSlider.max = param.yearDays
	updateMonthDay()}

function setDateTime() {
	let dt = new Date()
	param.year = dt.getFullYear()
	param.month = dt.getMonth() + 1
	param.day = dt.getDate()
	param.time = Math.floor(15 * (dt.getHours() + dt.getMinutes() / 60) * 4) / 4
	updateYear()}

function updateLatitude(latitude = param.latitude) {
	let l = Math.abs(latitude)
	UI.latitudeValue.textContent = l < 0.005 ? "0.00°" : l.toFixed(2) + "° " + (latitude > 0 ? "N" : "S")
	updateElevation()}

function updateLongitude(longitude = param.longitude) {
	let l = mod(longitude, 360, -180)
	param.longitude = l === -180 ? 180 : l
	let al = Math.abs(param.longitude)
	UI.longitudeValue.textContent = al < 0.005 ? "0.00°" :
		Math.abs(al - 180) < 0.005 ? "180.00°" : al.toFixed(2) + "° " + (param.longitude > 0 ? "E" : "W")
	param.timeZone = Math.round(param.longitude / 15)
	let tz = param.timeZone
	UI.timeZoneValue.textContent = formatTimeZone(tz)
	updateTime()}

function updateElevation(elevation = param.elevation) {
	param.elevation = elevation
	let horizonDip = getHorizonDip(param.latitude, elevation)
	let horizonText = (horizonDip > 0.00001 ? "−" : "") + horizonDip.toFixed(2) + "°"
	UI.elevationValue.textContent = elevation.toLocaleString("en-US") + " m (Hor. " + horizonText + ")"
	geoObserver = getGeoObserver(param.sidereal, param.latitude, param.ayanamsa,
		param.obliquity, param.elevation)
	update.sky = true}

function changeSystem(point, fromMode, toMode) {
	if(fromMode === "horizontal") point = fromHorizontal(point)
	else if(fromMode === "ecliptic") point = fromNirayana(point)
	if(toMode === "horizontal") return toHorizontal(point)
	else if(toMode === "ecliptic") return toNirayana(point)
	else return point}

function toScreen(point, fromMode, toMode) {
	return mdot(matrix.toScreen, changeSystem(point, fromMode, toMode))}

function fromScreen(point, fromMode, toMode) {
	return changeSystem(mdot(matrix.fromScreen, point), fromMode, toMode)}
