import '../public/style/global.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
        />
        <Routes>
          <Route element={<GeneralLayout />}>
            <Route path="/" element={<HomePage />} />
            {/* <Route path="/swap" element={<Swap />} /> */}
            {/* <Route path="/sell" element={<Sell />} /> */}
          </Route>          
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
