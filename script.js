const form = document.getElementById("coverForm");
const result = document.getElementById("result");
const copyBtn = document.getElementById("copyBtn");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const role = document.getElementById("role").value;
  const company = document.getElementById("company").value;
  const skills = document.getElementById("skills").value;

  const coverLetter = generateCoverLetter(name, role, company, skills);
  result.value = coverLetter;
});

function generateCoverLetter(name, role, company, skills) {
  return `Dear Hiring Manager at ${company},

I am ${name}, and I am excited to apply for the position of ${role}. With strong skills in ${skills}, I believe I can contribute effectively to your team.

I am passionate about delivering high-quality work, learning new technologies, and collaborating with teams to achieve business goals. I would love the opportunity to bring my skills and enthusiasm to ${company}.

Thank you for considering my application.

Sincerely,
${name}`;
}

// Copy to clipboard
copyBtn.addEventListener("click", () => {
  if (result.value === "") return;
  navigator.clipboard.writeText(result.value);
  alert("Cover letter copied to clipboard!");
});
