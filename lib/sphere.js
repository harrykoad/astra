
function meridian(theta, phi0 = 90) {
	let pts = []
	for(let p = -phi0; p <= phi0; p += 2) pts.push(toXYZ(theta, p))
	return pts}

function parallel(phi) {
	let pts = []
	for(let t = 0; t <= 360; t += 2) pts.push(toXYZ(t, phi))
	return pts}

function localHorizon(latitude = param.latitude, elevation = param.elevation) {
	let pts = []
	for(let t = 0; t <= 360; t += 2)
		pts.push(toXYZ(t, -getHorizonDip(latitude, elevation, t)))
	return pts}

function greatCircleArc(theta0, phi0, theta1, phi1, dir = 1) {
	let p0 = toXYZ(theta0, phi0), p1 = toXYZ(theta1, phi1)
	let a1 = Math.acos(clip(vdot(p0, p1), -1, 1))
	if(a1 === 0) return [dir === 1 ? p0 : p1]
	let axis = normalize(cross(p0, p1))
	if(Math.hypot(...axis) === 0) return dir === 1 ? [p0, p1] : [p1, p0]
	let pts = []
	for(let a = 0; a <= a1; a += 2 * DEGREE) {
		let t = dir === 1 ? a : a1 - a
		pts.push(translate(scale(p0, Math.cos(t)), scale(cross(axis, p0), Math.sin(t))))}
	let end = dir === 1 ? p1 : p0
	if(vdot(pts[pts.length - 1], end) < 1 - 1e-12) pts.push(end)
	return pts}

