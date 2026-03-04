const express = require('express');
const app = express();
const ShortUrl = require('./models/shortUrl');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost/urlShortener')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));

// HOME
app.get('/', async (req, res) => {
  const shortUrls = await ShortUrl.find();
  res.render("index", { shortUrls: shortUrls || [] });
});

// CREATE
app.post('/shortUrls', async (req, res) => {
  await ShortUrl.create({ full: req.body.url });
  res.redirect('/');
});

// DELETE  🔥 MUST COME BEFORE /:shortUrl
app.post('/delete/:id', async (req, res) => {
  try {
    await ShortUrl.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (err) {
    console.log(err);
    res.redirect('/');
  }
});

// REDIRECT  🔥 ALWAYS KEEP THIS LAST
// Dynamic routes are kept always last...
app.get('/:shortUrl', async (req, res) => {
  const shortUrl = await ShortUrl.findOne({ short: req.params.shortUrl });

  if (!shortUrl) return res.sendStatus(404);

  shortUrl.clicks++;
  shortUrl.save();

  res.redirect(shortUrl.full);
});

app.listen(process.env.PORT || 5050);

// const express = require('express');
// const app = express();
// const ShortUrl = require('./models/shortUrl');
// const mongoose = require('mongoose');

// mongoose.connect('mongodb://localhost/urlShortener')
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

// app.set("view engine", "ejs");
// app.use(express.urlencoded({ extended: false }));

// // HOME
// app.get('/', async (req, res) => {
//   const shortUrls = await ShortUrl.find();
//   res.render("index", { 
//     shortUrls: shortUrls || [], 
//     error: null 
//   });
// });

// // CREATE SHORT URL (WITH VALIDATION)
// app.post('/shortUrls', async (req, res) => {
//   const { url } = req.body;

//   try {
//     new URL(url); // Validates URL format
//   } catch {
//     const shortUrls = await ShortUrl.find();
//     return res.render("index", { 
//       shortUrls, 
//       error: "Invalid URL format! Please enter a valid URL (including http/https)." 
//     });
//   }

//   await ShortUrl.create({ full: url });
//   res.redirect('/');
// });

// // DELETE
// app.post('/delete/:id', async (req, res) => {
//   await ShortUrl.findByIdAndDelete(req.params.id);
//   res.redirect('/');
// });

// // REDIRECT (KEEP LAST)
// app.get('/:shortUrl', async (req, res) => {
//   const shortUrl = await ShortUrl.findOne({ short: req.params.shortUrl });

//   if (!shortUrl) return res.sendStatus(404);

//   shortUrl.clicks++;
//   await shortUrl.save();

//   res.redirect(shortUrl.full);
// });

// app.listen(process.env.PORT || 5050);





// <!DOCTYPE html>
// <html lang="en">
// <head>
//   <meta charset="UTF-8">
//   <meta name="viewport" content="width=device-width, initial-scale=1.0">
//   <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
//   <title>URL Shortener</title>
// </head>
// <body>
//   <div class="container mt-4">

//     <h1 class="mb-4">URL Shrinker</h1>

//     <!-- ERROR MESSAGE -->
//     <% if (error) { %>
//       <div class="alert alert-danger alert-dismissible fade show" role="alert">
//         <%= error %>
//         <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
//       </div>
//     <% } %>

//     <!-- FORM -->
//     <form action="/shortUrls" method="POST" class="mb-4">
//       <div class="input-group">
//         <input 
//           type="text" 
//           name="url" 
//           class="form-control" 
//           placeholder="Enter full URL (https://example.com)" 
//           required
//         >
//         <button class="btn btn-success" type="submit">
//           Shrink
//         </button>
//       </div>
//     </form>

//     <!-- TABLE -->
//     <div class="table-responsive">
//       <table class="table table-striped align-middle">
//         <thead>
//           <tr>
//             <th>Original URL</th>
//             <th>Shortened URL</th>
//             <th>Clicks</th>
//             <th>Delete</th>
//           </tr>
//         </thead>
//         <tbody>
//           <% shortUrls.forEach(shortUrl => { %>
//             <tr>
//               <td>
//                 <a href="<%= shortUrl.full %>" target="_blank">
//                   <%= shortUrl.full %>
//                 </a>
//               </td>
//               <td>
//                 <a href="/<%= shortUrl.short %>" target="_blank">
//                   <%= shortUrl.short %>
//                 </a>
//               </td>
//               <td><%= shortUrl.clicks %></td>
//               <td>
//                 <form action="/delete/<%= shortUrl._id %>" method="POST">
//                   <button 
//                     type="submit"
//                     class="btn btn-danger btn-sm"
//                     onclick="return confirm('Are you sure you want to delete this URL?')">
//                     Delete
//                   </button>
//                 </form>
//               </td>
//             </tr>
//           <% }) %>
//         </tbody>
//       </table>
//     </div>

//   </div>

//   <!-- Bootstrap JS (for dismissible alert) -->
//   <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
// </body>
// </html>




