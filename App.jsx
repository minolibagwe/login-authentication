
function App() {
	const [showPassword, setShowPassword] = React.useState(false);

	return (
		<div className="page">
			<div className="card">
				<div className="left">

					<label className="label" htmlFor="email">Email Address</label>
					<div className="inputWrap">
						<input id="email" type="email" className="input" placeholder="Enter your email" />
						<span className="inputIcon" aria-hidden="true"></span>
					</div>

					<label className="label" htmlFor="password">Password</label>
					<div className="inputWrap">
						<input
							id="password"
							type={showPassword ? 'text' : 'password'}
							className="input"
							placeholder="Enter your password"
						/>
						<button
							className="iconButton"
							aria-label={showPassword ? 'Hide password' : 'Show password'}
							onClick={() => setShowPassword(v => !v)}
							type="button"
						>
							{showPassword ? 'Hide' : 'Show'}
						</button>
					</div>

					<div className="helpRow">
						<a className="link" href="#">Lost your password? Follow me.</a>
					</div>

					<button className="primaryButton" type="button">
						Check-in To Your PMS
					</button>
				</div>

			
			</div>
		</div>
	);
}

window.App = App;


