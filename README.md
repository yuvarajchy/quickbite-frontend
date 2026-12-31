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

| Page | URL | Form |
|------|-----|------|
| Home (landing page) | `/` | Search |
| Register | `/register` | Create an account |
| Login | `/login` | Email, password, remember me |
| Forget Password | `/forget-password` | Email |

## Layout

- The homepage scrolls through a hero with search, categories, restaurants, ordering steps and a footer.
- Register, Login and Forget Password share a split screen layout.
- On small screens the side panel is hidden and the cards rearrange.

## Validation Rules

- Name and delivery address are required
- Email must be a valid email address
- Contact number must be a 10-digit Nepali mobile number starting with 97 or 98
- Password must be at least 6 characters
- Confirm password must match the password
- Search text must be at least 2 characters

When a form passes validation, it shows `Ready to send to backend`.
The forms are not connected to the backend yet.

## Folder Structure

```
app/          pages and global styles
components/   Logo, AuthLayout, InputField, Navbar, SearchForm, HowItWorks, Footer
lib/          validation schemas and sample data
public/       logo image
```