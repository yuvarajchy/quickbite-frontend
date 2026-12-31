# QuickBite Frontend

Web frontend for **QuickBite**, a food ordering and delivery system for Nepal.
Built for Sprint 2 of the ST6003CEM Web API Development module.

## Tech Stack

- Next.js (App Router) with TypeScript
- Tailwind CSS
- react-hook-form for form state
- zod for validation

## Getting Started

```bash
git clone https://github.com/yuvarajchy/quickbite-frontend.git
cd quickbite-frontend
npm install
npm run dev
```

Open `http://localhost:3000`.

## Pages

| Page | URL | After validation succeeds |
|------|-----|---------------------------|
| Home (landing page) | `/` | Search shows an alert |
| Register | `/register` | Opens the Login page |
| Login | `/login` | Opens the Homepage |
| Forget Password | `/forget-password` | Shows an alert |

The forms are not connected to the backend yet.

## Layout

- The homepage has a sticky navbar, hero, categories, restaurants, ordering steps and footer.
- Register, Login and Forget Password share a split screen layout.
- The layout adjusts to small screens.

## Validation Rules

- Name and delivery address are required
- Email must be a valid email address
- Contact number must be a 10-digit Nepali mobile number starting with 97 or 98
- Password must be at least 6 characters
- Confirm password must match the password
- Search text must be at least 2 characters

## Folder Structure

```
app/          pages and global styles
components/   reusable layout, form and homepage parts
lib/          validation schemas and sample data
public/       logo image
```