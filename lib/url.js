function getQueryValue(query, names) {
	for(let name of names) {
		let value = query.get(name)
		if(value !== null && value.trim() !== "") return value.trim()}
	return null}

function getURLQuery() {
	let parts = []
	if(window.location.search) parts.push(window.location.search.replace(/^\?/, ""))
	if(window.location.hash.match(/^#[?&]/)) parts.push(window.location.hash.slice(2))
	if(!window.location.search) {
		let pathQuery = window.location.pathname.match(/&([^/?#]*)$/)
		if(pathQuery) parts.push(pathQuery[1])}
	return new URLSearchParams(parts.join("&"))}

