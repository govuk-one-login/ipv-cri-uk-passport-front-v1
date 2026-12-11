import Controller from "hmpo-form-wizard/lib/controller/index.js";
import { PassportDetailsController } from "./details.js";

describe("details controller", () => {
  const details = new PassportDetailsController({ route: "/test" });

  let req;
  let res;
  let next;
  let sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    const setup = setupDefaultMocks();
    req = setup.req;
    res = setup.res;
    next = setup.next;
  });
  afterEach(() => sandbox.restore());

  it("should be an instance of wizard Controller", () => {
    expect(details).to.be.an.instanceOf(Controller);
  });

  it("should clear showRetryMessage in session", async () => {
    req.sessionModel.set("showRetryMessage", true);
    req.form = {
      options: {
        dateFields: []
      }
    };

    await details.saveValues(req, res, next);

    expect(req.sessionModel.get("showRetryMessage")).to.equal(false);
  });

  it("should not pad the year field", async () => {
    var value = "30";
    var offset = 0;

    var finalYear = await details._padYear(value, offset);

    expect(finalYear).to.equal("30");
  });

  it("should pad the day and month but not the year when combining date parts", () => {
    req.form = {
      options: { fields: { dateOfBirth: {} } },
      values: {
        "dateOfBirth-day": "1",
        "dateOfBirth-month": "2",
        "dateOfBirth-year": "62"
      }
    };

    details.processDateField(req, "dateOfBirth");

    expect(req.form.values.dateOfBirth).to.equal("62-02-01");
  });
});
