// import Image from "next/image";

export default function Home() {
  return (
    <div>
      <body className="bg-gray-50 font-sans">
        <nav className="bg-white shadow-lg sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <div className="flex-shrink-0 flex items-center">
                  <i className="fas fa-futbol text-emerald-500 text-2xl mr-2"></i>
                  <span className="text-xl font-bold text-gray-900">Manny</span>
                </div>
                <div className="hidden md:ml-6 md:flex md:space-x-8">
                  <a
                    href="#
                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                  >Features</a>
                  <a
                    href="#how-it-works"
                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                  >How It Works</a>
                  <a
                    href="#pricing"
                    className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium"
                  >Pricing</a>
                </div>
              </div>
              <div className="hidden md:flex items-center">
                <button
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md text-sm font-medium transition duration-300"
                >
                  Login
                </button>
                <a
                  href="Prokick.html"
                  className="text-gray-500 hover:text-gray-700 px-3 py-2 text-sm font-medium"
                >Sign up Free</a>
              </div>
              <div className="-mr-2 flex items-center md:hidden">
                <button
                  id="mobile-menu-button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
                >
                  <svg
                    className="h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                  <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* <!-- Mobile menu --> */}
          <div id="mobile-menu" className="hidden">
            <div className="pt-2 pb-3 space-y-1">
              <a
                href="#features"
                className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
              >Features</a>
              <a
                href="#how-it-works"
                className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
              >How It Works</a>
              <a
                href="#pricing"
                className="border-transparent text-gray-500 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-700 block pl-3 pr-4 py-2 border-l-4 text-base font-medium"
              >Pricing</a>
              <div className="mt-4 pl-3 pr-4">
                <a
                  href="signup.html"
                  className="block w-full text-left bg-gray-100 hover:bg-gray-200 text-gray-800 px-4 py-2 rounded-md text-base font-medium transition duration-300 mb-2"
                >Sign up Free</a>
                <button
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md text-base font-medium transition duration-300"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* form */}
        <div className="mt-20 mb-10 flex items-center justify-center px-4">
          <div
            className="flex w-full max-w-5xl bg-white rounded-xl shadow-lg overflow-hidden">

            {/* Left: Login Form */}
            <div className="w-full md:w-1/2 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back</h2>
              <p className="text-sm text-gray-600 mb-6">
                Don't have an account?
                <a href="#" className="text-green-600 hover:underline"> Sign up here</a>
              </p>

              <form>
                <div className="mb-4">
                  <label className="block text-gray-700 text-sm mb-2" for="email"
                  >Email address</label>

                  <input
                    className="w-full px-4 py-2 border rounded-md outline-green-600"
                    type="email"
                    id="email"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 text-sm mb-2" for="password">Password</label>
                  <input
                    className="w-full px-4 py-2 border rounded-md outline-green-600"
                    type="password"
                    id="password"
                    placeholder="••••••••"
                    required
                  />
                </div>

                <div className="flex justify-between items-center mb-6">
                  <label className="inline-flex items-center">
                    <input type="checkbox" className="che form-checkbox accent-green-600" />
                    <span className="ml-2 text-sm text-gray-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm text-green-600 hover:underline"
                  >Forgot password?</a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition cursor-pointer"
                >
                  Login
                </button>
              </form>

              <div className="mt-6 flex items-center justify-between">
                <span className="border-b w-1/5 lg:w-1/4"></span>
                <span className="text-xs text-center text-gray-500 uppercase"
                >Or sign in with</span>
                <span className="border-b w-1/5 lg:w-1/4"></span>
              </div>

              <div className="icons-img flex mt-6 gap-4">
                <button>
                  <img
                    src="https://img.icons8.com/color/16/000000/google-logo.png"
                  />
                  Google
                </button>

                <button>
                  <img src="https://img.icons8.com/ios-filled/16/1877F2/facebook-new.png" />
                  Facebook
                </button>

                <button>
                  <img
                    src="https://img.icons8.com/ios-filled/16/000000/mac-os.png"
                  />
                  Apple
                </button>
              </div>
            </div>

            {/* Right Side - Benefits */}
            <div className="hidden md:block w-1/2 gradient-bg p-10">
              <div className="h-full flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-6">Why Join Us?</h3>
                <ul className="space-y-6">
                  <li className="flex items-start">

                    <div className="flex-shrink-0 h-6 w-6 text-emerald-300">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <p className="ml-3 text-lg">
                      Personalized training programs based on your position and
                      skill level
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 text-emerald-300">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <p className="ml-3 text-lg">
                      Track your progress with detailed analytics and visual reports
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 text-emerald-300">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <p className="ml-3 text-lg">
                      Get AI-powered feedback on your technique and gameplay
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 text-emerald-300">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <p className="ml-3 text-lg">
                      Connect with coaches for personalized feedback
                    </p>
                  </li>
                  <li className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 text-emerald-300">
                      <i className="fas fa-check-circle"></i>
                    </div>
                    <p className="ml-3 text-lg">
                      Compete in challenges and climb the leaderboards
                    </p>
                  </li>
                </ul>

                <div className="mt-12 bg-white bg-opacity-10 rounded-lg p-5">
                  <div className="flex items-center">
                    <img
                      className="h-12 w-12 rounded-full object-cover"
                      src="./favicon.ico"
                      alt="Testimonial"
                    />
                    <div className="ml-4 text-black">
                      <p className="font-medium">
                        "ProKick helped me improve my weak foot finishing by 40% in
                        just 3 months!"
                      </p>
                      <p className="text-sm text-black mt-1">
                        Marcus Johnson, U18 Academy
                      </p>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </body>
    </div>
  );
}
