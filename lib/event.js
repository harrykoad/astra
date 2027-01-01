function parseNumber(value, fallback) {
	const input = value && typeof value === "object" && "value" in value ? value : null
	function parse(text) {
		text = String(text ?? "").trim().replace(/−/g, "-").replace(/,/g, "")
		return text === "" ? NaN : Number(text)}
	let number = parse(input ? input.value : value)
	if(!Number.isFinite(number)) {
		if(fallback === undefined && input) fallback = input.nudgeFallback
		number = parse(fallback)}
	return Number.isFinite(number) ? number : NaN}

function addNudgeListeners(input, nudge, commit = null) {
	function remember() {
		input.nudgeFallback = input.value
		if(typeof modal !== "undefined") modal.temp.fallback = input.value}
	if(commit) input.onchange = commit
	input.addEventListener("focus", remember)
	input.addEventListener("keydown", event => {
		if(event.key === "Enter" && commit) {event.preventDefault(); commit(); return}
		if(event.key !== "ArrowUp" && event.key !== "ArrowDown") return
		event.preventDefault()
		nudge(event.key === "ArrowUp" ? 1 : -1, !event.shiftKey)
		remember()})
	input.addEventListener("wheel", event => {
		if(event.ctrlKey || event.metaKey || event.deltaY === 0) return
		event.preventDefault()
		nudge(event.deltaY < 0 ? 1 : -1, !event.shiftKey)
		remember()}, {passive: false})}

