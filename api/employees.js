import {
  deleteEmployee,
  getEmployee,
  getEmployees,
  updateEmployee,
} from "#db/queries/employees";
import express from "express";
const router = express.Router();
export default router;

router.get("/", async (req, res) => {
  const employees = await getEmployees();
  res.send(employees);
});

router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body is required.");
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res
      .status(400)
      .send("Missing required fields: name, birthday, salary");
  }
  const employee = await createEmployee({ name, birthday, salary });
  res.status(201).send(employee);
});

router.param("id", async (req, res, next, id) => {
  //regular expression (RegExp)
  //Allows you to match strings
  //regex101.com for reference
  if (!/^\d+$/.test(id))
    return res.status(400).send("ID must be a positive integer.");

  const employee = await getEmployee(id);
  if (!employee) return res.status(404).send("Employee not found.");
  //Can attatch new properties to the req. object for subsequent
  //middleware

  req.employee = employee;
  next();
});

router.get("/:id", async (req, res) => {
  await deleteEmployee(req.employee.id);
  res.sendStatus(204);
});

router.put("/:id", async (req, res) => {
  if (!req.body) return res.status(400).send("Request body required.");
  const { name, birthday, salary } = req.body;
  if (!name || !birthday || !salary) {
    return res
      .status(400)
      .send("Missing required fields: name, birthday, salary");
  }

  const employee = await updateEmployee({
    id: req.employee.id,
    name,
    birthday,
    salary,
  });
  res.send(employee);
});
