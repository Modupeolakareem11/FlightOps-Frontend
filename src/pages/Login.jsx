import { Plane } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleLogin(e) {
    e.preventDefault();

    if (email === "mo123" && password === "1234") {
      setError("");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password.");
    }
  }

  return (
    <div className="min-h-screen flex bg-[#07111F]">

      {/* LEFT PANEL */}

      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#07111F] via-[#0B1B33] to-[#10284A] items-center justify-center px-16">

        <div className="max-w-xl">

          <div className="w-24 h-24 rounded-3xl bg-[#F4C430] flex items-center justify-center shadow-xl mb-10">
            <Plane size={42} className="text-black" />
          </div>

          <h1 className="text-6xl font-bold text-white leading-tight">
            FlightOps AI
          </h1>

          <p className="text-2xl text-yellow-400 mt-5 font-semibold">
            Intelligent Flight Operations Platform
          </p>

          <p className="text-slate-300 text-lg leading-8 mt-8">
            Monitor aircraft, upload operational flight plans, analyze NOTAMs,
            receive AI-powered operational recommendations, and manage airline
            operations from one intelligent platform.
          </p>

          <div className="grid grid-cols-3 gap-10 mt-14">

            <div>
              <h2 className="text-4xl font-bold text-white">128</h2>
              <p className="text-slate-400 mt-2">Flights</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-white">42</h2>
              <p className="text-slate-400 mt-2">Airports</p>
            </div>

            <div>
              <h2 className="text-4xl font-bold text-white">99.9%</h2>
              <p className="text-slate-400 mt-2">System Uptime</p>
            </div>

          </div>

        </div>

      </div>

      {/* RIGHT PANEL */}

      <div className="flex-1 flex items-center justify-center px-10">

        <div className="w-full max-w-md bg-[#10223B] rounded-3xl border border-slate-700 shadow-2xl p-10">

          <div className="text-center mb-8">

            <h2 className="text-3xl font-bold text-white">
              Sign In to FlightOps AI
            </h2>

            <p className="text-slate-400 mt-2">
              Access your Flight Operations Control Center
            </p>

          </div>

          <form
            onSubmit={handleLogin}
            autoComplete="off"
            className="space-y-6"
          >

            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-14 rounded-xl bg-[#16273D] border border-slate-600 px-5 text-white outline-none focus:border-yellow-400 transition"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-14 rounded-xl bg-[#16273D] border border-slate-600 px-5 text-white outline-none focus:border-yellow-400 transition"
            />

            {error && (
              <div className="bg-red-900/30 border border-red-600 text-red-300 rounded-lg px-4 py-3 text-sm">
                {error}
              </div>
            )}

            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2 text-slate-300">

                <input
                  type="checkbox"
                  className="accent-yellow-400"
                />

                Remember Me

              </label>

              <button
                type="button"
                className="text-yellow-400 hover:text-yellow-300 transition"
              >
                Forgot Password?
              </button>

            </div>

            <button
              type="submit"
              className="w-full h-14 rounded-xl bg-[#F4C430] text-black font-bold text-lg hover:bg-yellow-300 transition"
            >
              Access Mission Control
            </button>

          </form>

          <div className="mt-8 border-t border-slate-700 pt-6">

            <p className="text-center text-slate-400 text-sm">
              Demo Login
            </p>

            <p className="text-center text-yellow-400 mt-2 text-sm">
              Email: <strong>mo123</strong>
            </p>

            <p className="text-center text-yellow-400 text-sm">
              Password: <strong>1234</strong>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}