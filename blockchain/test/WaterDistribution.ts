import { expect } from "chai";
import hre from "hardhat";
import "hardhat/register";

const { ethers } = hre as any

describe("WaterDistribution", function () {
  async function deployWaterFixture() {
    if (!ethers) throw new Error("Ethers n'est pas chargé.");

    const [owner] = await ethers.getSigners();
    const WaterDistribution = await ethers.getContractFactory("WaterDistribution");
    const water = await WaterDistribution.deploy(10n);
    return { water, owner };
  }

  it("Devrait enregistrer un utilisateur et charger son solde", async function () {
    const { water } = await deployWaterFixture();
    const rfid = "RFID_123";

    await water.registerUser(rfid);
    await water.topUpBalance(rfid, 500n);

    const balance = await water.getUserBalance(rfid);
    expect(balance).to.equal(500n);
  });

  it("Devrait déduire le solde après achat d'eau", async function () {
    const { water } = await deployWaterFixture();
    const rfid = "RFID_456";

    await water.addTap(1, "Kinsuka");
    await water.registerUser(rfid);
    await water.topUpBalance(rfid, 100n);
    
    await water.buyWater(rfid, 1, 5n);

    const finalBalance = await water.getUserBalance(rfid);
    expect(finalBalance).to.equal(50n);
  });
});